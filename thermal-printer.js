(function (global) {
  'use strict';

  const BLE_SERVICES = [
    { service: '000018f0-0000-1000-8000-00805f9b34fb', write: '00002af1-0000-1000-8000-00805f9b34fb' },
    { service: 'e7810a71-73ae-499d-8c15-faa9aef0c3f2', write: 'bef8d6c9-9c21-4c9e-b632-bd58c1009f9f' },
    { service: '49535343-fe7d-4ae5-8fa9-9fafd205e455', write: '49535343-8841-43f4-a8d4-ecbe34729bb3' },
    { service: '0000ff00-0000-1000-8000-00805f9b34fb', write: '0000ff02-0000-1000-8000-00805f9b34fb' },
    { service: '0000ffe0-0000-1000-8000-00805f9b34fb', write: '0000ffe1-0000-1000-8000-00805f9b34fb' },
    { service: '6e400001-b5a3-f393-e0a9-e50e24dcca9e', write: '6e400002-b5a3-f393-e0a9-e50e24dcca9e' }
  ];

  const printer = {
    type: 'none',
    name: '',
    serialPort: null,
    usbDevice: null,
    usbInterface: null,
    usbEndpoint: null,
    bleDevice: null,
    bleCharacteristic: null,
    lastError: ''
  };

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function supported() {
    const policy = global.document?.permissionsPolicy || global.document?.featurePolicy;
    // Only hide a browser route when the API is unavailable or policy explicitly blocks it.
    const allowed = feature => global.isSecureContext !== false &&
      !(typeof policy?.features === 'function' && policy.features().includes(feature) &&
        typeof policy.allowsFeature === 'function' && !policy.allowsFeature(feature));
    return {
      serial: allowed('serial') && typeof global.navigator?.serial?.requestPort === 'function',
      usb: allowed('usb') && typeof global.navigator?.usb?.requestDevice === 'function',
      ble: allowed('bluetooth') && typeof global.navigator?.bluetooth?.requestDevice === 'function'
    };
  }

  function status() {
    return {
      type: printer.type,
      name: printer.name,
      connected: printer.type !== 'none',
      serialConnected: printer.type === 'serial' && !!printer.serialPort,
      usbConnected: printer.type === 'usb' && !!printer.usbDevice,
      bleConnected: printer.type === 'ble' && !!printer.bleCharacteristic,
      lastError: printer.lastError,
      supported: supported()
    };
  }

  function explainError(error) {
    if (!error) return 'Printer connect nahi ho paaya.';
    if (error.name === 'NotFoundError') return 'Printer select nahi kiya gaya.';
    if (error.name === 'SecurityError') return 'Printer connect karne ke liye HTTPS ya localhost aur browser permission chahiye.';
    if (error.name === 'NetworkError') return 'Printer ne connection accept nahi kiya. Printer on hai aur kisi aur device se connected to nahi?';
    return error.message || String(error);
  }

  async function connectSerial(baudRate) {
    if (!supported().serial) throw new Error('Is browser mein USB / Bluetooth serial direct print support nahi hai.');
    let port;
    try {
      port = await navigator.serial.requestPort({
        allowedBluetoothServiceClassIds: ['00001101-0000-1000-8000-00805f9b34fb']
      });
    } catch (error) {
      if (error.name === 'TypeError') port = await navigator.serial.requestPort();
      else throw error;
    }
    await openSerialPort(port, baudRate || 9600);
    printer.type = 'serial';
    printer.baudRate = Number(baudRate) || 9600;
    printer.serialPort = port;
    printer.name = port.getInfo ? 'USB / Bluetooth serial printer' : 'Serial printer';
    printer.lastError = '';
    port.addEventListener('disconnect', () => {
      if (printer.serialPort === port) {
        printer.type = 'none';
        printer.serialPort = null;
        printer.name = '';
      }
    });
    return status();
  }

  async function openSerialPort(port, baudRate) {
    if (port.readable && port.writable) return;
    try {
      await port.open({ baudRate: Number(baudRate) || 9600 });
    } catch (error) {
      if (!port.readable || !port.writable) throw error;
    }
  }

  async function findUsbEndpoint(device) {
    if (!device.configuration) await device.selectConfiguration(1);
    for (const iface of device.configuration.interfaces) {
      for (const alternate of iface.alternates) {
        for (const endpoint of alternate.endpoints) {
          if (endpoint.direction === 'out' && (endpoint.type === 'bulk' || endpoint.type === 'interrupt')) {
            return {
              interfaceNumber: iface.interfaceNumber,
              alternateSetting: alternate.alternateSetting,
              endpointNumber: endpoint.endpointNumber
            };
          }
        }
      }
    }
    throw new Error('Is USB device mein printer output endpoint nahi mila.');
  }

  async function openUsbDevice(device) {
    if (!device.opened) await device.open();
    const endpoint = await findUsbEndpoint(device);
    if (device.configuration && device.configuration.interfaces.find(item => item.interfaceNumber === endpoint.interfaceNumber)?.claimed !== true) {
      try {
        await device.claimInterface(endpoint.interfaceNumber);
        if (endpoint.alternateSetting) await device.selectAlternateInterface(endpoint.interfaceNumber, endpoint.alternateSetting);
      } catch (error) {
        if (!device.configuration.interfaces.find(item => item.interfaceNumber === endpoint.interfaceNumber)?.claimed) throw error;
      }
    }
    printer.usbDevice = device;
    printer.usbInterface = endpoint.interfaceNumber;
    printer.usbEndpoint = endpoint.endpointNumber;
    printer.name = device.productName || device.manufacturerName || 'USB thermal printer';
  }

  async function connectUsb() {
    if (!supported().usb) throw new Error('Is browser mein direct USB print support nahi hai.');
    const device = await navigator.usb.requestDevice({ filters: [] });
    await openUsbDevice(device);
    printer.type = 'usb';
    printer.lastError = '';
    device.addEventListener('disconnect', () => {
      if (printer.usbDevice === device) {
        printer.type = 'none';
        printer.usbDevice = null;
        printer.usbInterface = null;
        printer.usbEndpoint = null;
        printer.name = '';
      }
    });
    return status();
  }

  async function findBleCharacteristic(server) {
    for (const profile of BLE_SERVICES) {
      try {
        const service = await server.getPrimaryService(profile.service);
        const characteristic = await service.getCharacteristic(profile.write);
        return characteristic;
      } catch (_) { /* Try the next common thermal printer profile. */ }
    }
    try {
      const services = await server.getPrimaryServices();
      for (const service of services) {
        try {
          const characteristics = await service.getCharacteristics();
          const characteristic = characteristics.find(item => item.properties.write || item.properties.writeWithoutResponse);
          if (characteristic) return characteristic;
        } catch (_) { /* Continue searching. */ }
      }
    } catch (_) { /* Some browsers only expose explicitly permitted services. */ }
    throw new Error('BLE printer ka write channel nahi mila. Is printer ke liye USB/Bluetooth serial ya PDF print use karein.');
  }

  async function connectBle() {
    if (!supported().ble) throw new Error('Is browser mein Web Bluetooth support nahi hai.');
    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: BLE_SERVICES.map(item => item.service)
    });
    if (!device.gatt) throw new Error('Selected device BLE printer nahi hai.');
    const server = await device.gatt.connect();
    const characteristic = await findBleCharacteristic(server);
    printer.type = 'ble';
    printer.bleDevice = device;
    printer.bleCharacteristic = characteristic;
    printer.name = device.name || 'BLE thermal printer';
    printer.lastError = '';
    device.addEventListener('gattserverdisconnected', () => {
      if (printer.bleDevice === device) {
        printer.bleCharacteristic = null;
      }
    });
    return status();
  }

  async function restoreSavedPrinter(baudRate) {
    try {
      if (supported().serial && navigator.serial.getPorts) {
        const ports = await navigator.serial.getPorts();
        if (ports && ports.length === 1) {
          await openSerialPort(ports[0], baudRate || 9600);
          printer.type = 'serial';
          printer.serialPort = ports[0];
          printer.name = 'USB / Bluetooth serial printer';
          return status();
        }
      }
      if (supported().usb && navigator.usb.getDevices) {
        const devices = await navigator.usb.getDevices();
        if (devices && devices.length === 1) {
          await openUsbDevice(devices[0]);
          printer.type = 'usb';
          return status();
        }
      }
    } catch (error) {
      printer.lastError = explainError(error);
    }
    return status();
  }

  async function sendSerial(bytes) {
    const port = printer.serialPort;
    if (!port) throw new Error('Serial printer connected nahi hai.');
    await openSerialPort(port, printer.baudRate || 9600);
    const writer = port.writable.getWriter();
    try {
      for (let offset = 0; offset < bytes.length; offset += 1024) {
        await writer.write(bytes.slice(offset, offset + 1024));
      }
    } finally {
      writer.releaseLock();
    }
  }

  async function sendUsb(bytes) {
    const device = printer.usbDevice;
    if (!device || printer.usbEndpoint === null) throw new Error('USB printer connected nahi hai.');
    if (!device.opened) await device.open();
    for (let offset = 0; offset < bytes.length; offset += 64) {
      await device.transferOut(printer.usbEndpoint, bytes.slice(offset, offset + 64));
    }
  }

  async function sendBle(bytes) {
    if (!printer.bleDevice || !printer.bleDevice.gatt) throw new Error('BLE printer connected nahi hai.');
    if (!printer.bleDevice.gatt.connected) await printer.bleDevice.gatt.connect();
    if (!printer.bleCharacteristic) {
      const server = printer.bleDevice.gatt;
      printer.bleCharacteristic = await findBleCharacteristic(server);
    }
    const characteristic = printer.bleCharacteristic;
    const properties = characteristic.properties;
    if (properties.write && typeof characteristic.writeValueWithResponse === 'function') {
      for (let offset = 0; offset < bytes.length; offset += 100) {
        await characteristic.writeValueWithResponse(bytes.slice(offset, offset + 100));
      }
    } else if (properties.writeWithoutResponse && typeof characteristic.writeValueWithoutResponse === 'function') {
      for (let offset = 0; offset < bytes.length; offset += 20) {
        await characteristic.writeValueWithoutResponse(bytes.slice(offset, offset + 20));
        await sleep(15);
      }
    } else if (typeof characteristic.writeValue === 'function') {
      for (let offset = 0; offset < bytes.length; offset += 20) {
        await characteristic.writeValue(bytes.slice(offset, offset + 20));
        await sleep(20);
      }
    } else {
      throw new Error('BLE printer ka write mode supported nahi hai.');
    }
  }

  async function printBytes(bytes) {
    const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    try {
      if (printer.type === 'serial') await sendSerial(data);
      else if (printer.type === 'usb') await sendUsb(data);
      else if (printer.type === 'ble') await sendBle(data);
      else throw new Error('Direct thermal printer connected nahi hai.');
      printer.lastError = '';
      return { ok: true, bytes: data.length, type: printer.type, name: printer.name };
    } catch (error) {
      printer.lastError = explainError(error);
      throw error;
    }
  }

  async function disconnect() {
    try {
      if (printer.serialPort) await printer.serialPort.close();
      if (printer.usbDevice && printer.usbDevice.opened) {
        try { await printer.usbDevice.releaseInterface(printer.usbInterface); } catch (_) { /* Already released. */ }
        await printer.usbDevice.close();
      }
      if (printer.bleDevice && printer.bleDevice.gatt && printer.bleDevice.gatt.connected) printer.bleDevice.gatt.disconnect();
    } catch (_) { /* The device may already be disconnected. */ }
    printer.type = 'none';
    printer.name = '';
    printer.serialPort = null;
    printer.usbDevice = null;
    printer.usbInterface = null;
    printer.usbEndpoint = null;
    printer.bleDevice = null;
    printer.bleCharacteristic = null;
    return status();
  }

  /* ESC/POS text builder */
  function asciiText(value) {
    return String(value ?? '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/₹/g, 'Rs. ')
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, '-')
      .replace(/×/g, 'x')
      .replace(/·/g, '.')
      .replace(/−/g, '-')
      .replace(/[^\x20-\x7E\n]/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function wrapText(text, width) {
    const clean = asciiText(text);
    if (!clean) return [''];
    const words = clean.split(/\s+/);
    const lines = [];
    let current = '';
    words.forEach(word => {
      if (!current) current = word;
      else if (`${current} ${word}`.length <= width) current += ` ${word}`;
      else {
        lines.push(current);
        current = word;
      }
      while (current.length > width) {
        lines.push(current.slice(0, width));
        current = current.slice(width);
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  function padColumns(left, right, width) {
    const leftText = asciiText(left);
    const rightText = asciiText(right);
    const available = Math.max(4, width - rightText.length - 1);
    const wrapped = wrapText(leftText, available);
    const first = wrapped.shift() || '';
    const gap = Math.max(1, width - first.length - rightText.length);
    const result = [first + ' '.repeat(gap) + rightText];
    wrapped.forEach(line => result.push(line));
    return result;
  }

  class EscPosBuilder {
    constructor() {
      this.data = [];
    }
    raw(...values) {
      values.forEach(value => this.data.push(value & 0xff));
      return this;
    }
    init() {
      return this.raw(0x1b, 0x40, 0x1c, 0x2e, 0x1b, 0x74, 0, 0x1b, 0x61, 0);
    }
    alignLeft() { return this.raw(0x1b, 0x61, 0); }
    alignCenter() { return this.raw(0x1b, 0x61, 1); }
    bold(on) { return this.raw(0x1b, 0x45, on ? 1 : 0); }
    size(double) { return this.raw(0x1d, 0x21, double ? 0x11 : 0x00); }
    text(value) {
      const text = asciiText(value);
      for (let i = 0; i < text.length; i++) this.data.push(text.charCodeAt(i) & 0xff);
      return this;
    }
    line(value) { return this.text(value).raw(0x0a); }
    feed(lines) { return this.raw(0x1b, 0x64, Math.max(1, Math.min(10, lines || 1))); }
    bytes() { return new Uint8Array(this.data); }
  }

  function buildEscPos(lines, paperWidth) {
    const width = String(paperWidth) === '58' ? 32 : 48;
    const builder = new EscPosBuilder().init();
    (lines || []).forEach(line => {
      if (line.rule) {
        builder.alignLeft().bold(false).size(false);
        builder.line('-'.repeat(width));
        return;
      }
      if (line.gap) {
        builder.alignLeft().size(false);
        builder.feed(line.gap);
        return;
      }
      if (line.row) {
        builder.alignLeft().bold(!!line.bold).size(false);
        padColumns(line.row.left, line.row.right, width).forEach(textLine => builder.line(textLine));
        builder.bold(false);
        return;
      }
      const align = line.align || 'left';
      if (align === 'center') builder.alignCenter();
      else builder.alignLeft();
      builder.bold(!!line.bold).size(!!line.double);
      const characterWidth = line.double ? Math.floor(width / 2) : width;
      wrapText(line.text, characterWidth).forEach(textLine => builder.line(textLine));
      builder.bold(false).size(false).alignLeft();
    });
    builder.feed(4);
    return builder.bytes();
  }

  /* Exact-size text PDF builder. This never creates an A4 page. */
  function pdfEscape(value) {
    return asciiText(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  function approximateTextWidth(text, size) {
    return asciiText(text).length * size * 0.6;
  }

  function wrapPdfText(text, maxWidth, size) {
    const clean = asciiText(text);
    if (!clean) return [''];
    const maxChars = Math.max(8, Math.floor(maxWidth / (size * 0.6)));
    return wrapText(clean, maxChars);
  }

  /* Text PDF builder for Latin-1 receipts. Unicode receipts go through
     buildImagePdfBlob so the browser shapes Hindi (matras, conjuncts) properly. */
  function buildTextPdfBlob(lines, paperWidth) {
    const widthMm = String(paperWidth) === '58' ? 58 : 80;
    const ptPerMm = 72 / 25.4;
    const pageWidth = widthMm * ptPerMm;
    const marginMm = widthMm === 58 ? 3 : 4;
    const margin = marginMm * ptPerMm;
    const contentWidth = pageWidth - margin * 2;
    const commands = [];
    let cursorY = 0;

    function drawText(text, x, y, size, bold, align) {
      const width = approximateTextWidth(text, size);
      let drawX = x;
      if (align === 'center') drawX = x + (contentWidth - width) / 2;
      else if (align === 'right') drawX = x + contentWidth - width;
      commands.push(`BT /${bold ? 'F2' : 'F1'} ${size.toFixed(2)} Tf ${drawX.toFixed(2)} ${y.toFixed(2)} Td (${pdfEscape(text)}) Tj ET`);
    }

    (lines || []).forEach(line => {
      if (line.rule) {
        cursorY -= 3;
        commands.push(`${margin.toFixed(2)} ${cursorY.toFixed(2)} m ${(pageWidth - margin).toFixed(2)} ${cursorY.toFixed(2)} l S`);
        cursorY -= 6;
        return;
      }
      if (line.gap) {
        cursorY -= line.gap * 5;
        return;
      }
      if (line.row) {
        const size = line.small ? 8 : 9.5;
        const lineHeight = size + 4;
        const right = asciiText(line.row.right);
        const leftMax = Math.max(20, contentWidth - approximateTextWidth(right, size) - 5);
        const wrappedLeft = wrapPdfText(line.row.left, leftMax, size);
        wrappedLeft.forEach((text, index) => {
          cursorY -= lineHeight;
          drawText(text, margin, cursorY, size, !!line.bold, 'left');
          if (index === 0) drawText(right, margin, cursorY, size, !!line.bold, 'right');
        });
        return;
      }
      const size = line.double ? 16 : line.small ? 8 : 10;
      const lineHeight = size + 4;
      wrapPdfText(line.text, contentWidth, size).forEach(text => {
        cursorY -= lineHeight;
        drawText(text, margin, cursorY, size, !!line.bold, line.align || 'left');
      });
    });

    const contentHeight = Math.abs(cursorY);
    const pageHeight = contentHeight + margin * 2 + 6;
    const offsetY = pageHeight - margin;
    const shiftedCommands = commands.map(command => command.replace(/(-?\d+\.\d+)\s+(-?\d+\.\d+)\s+(Td|m|l)/g, (match, x, y, op) => {
      if (op === 'Td') return `${x} ${(Number(y) + offsetY).toFixed(2)} ${op}`;
      if (op === 'm' || op === 'l') return `${x} ${(Number(y) + offsetY).toFixed(2)} ${op}`;
      return match;
    }));
    const stream = shiftedCommands.join('\n');
    const objects = [];
    objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    objects[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
    objects[3] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`;
    objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>';
    objects[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>';
    objects[6] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (let i = 1; i <= 6; i++) {
      offsets[i] = pdf.length;
      pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
    }
    const xrefOffset = pdf.length;
    pdf += 'xref\n0 7\n0000000000 65535 f \n';
    for (let i = 1; i <= 6; i++) pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    pdf += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  /* Unicode receipt PDF: one greyscale page image on the same thermal width.
     Canvas text uses the browser's own shaping, so Devanagari comes out right. */
  const UNICODE_FONT_STACK = '"Noto Sans Devanagari", "Nirmala UI", "Mangal", "Noto Sans", "DejaVu Sans", ui-monospace, monospace';

  function hasWideChars(value) {
    return /[^\x20-\x7E\u00A0-\u00FF]/.test(String(value ?? ''));
  }

  function linesNeedImagePdf(lines) {
    return (lines || []).some(line => {
      if (!line) return false;
      if (line.row) return hasWideChars(line.row.left) || hasWideChars(line.row.right);
      return hasWideChars(line.text);
    });
  }

  function jpegComponentCount(bytes) {
    let i = 2;
    while (i + 9 < bytes.length) {
      if (bytes[i] !== 0xff) { i += 1; continue; }
      const marker = bytes[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      const len = (bytes[i + 2] << 8) | bytes[i + 3];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return bytes[i + 9] || 3;
      }
      i += 2 + len;
    }
    return 3;
  }

  function buildImagePdfBlob(lines, paperWidth) {
    const widthMm = String(paperWidth) === '58' ? 58 : 80;
    const ptPerMm = 72 / 25.4;
    const pageWidth = widthMm * ptPerMm;
    const marginMm = widthMm === 58 ? 3 : 4;
    const margin = marginMm * ptPerMm;
    const contentWidth = pageWidth - margin * 2;
    const scale = 4; // pixels per point, about 288 dpi on the thermal roll

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const fontFor = (sizePx, bold) => `${bold ? '700 ' : '400 '}${sizePx}px ${UNICODE_FONT_STACK}`;
    const measure = (text, size, bold) => {
      ctx.font = fontFor(size, bold);
      return ctx.measureText(String(text ?? '')).width;
    };
    const wrap = (text, maxWidth, size, bold) => {
      const clean = String(text ?? '').replace(/\s{2,}/g, ' ').trim();
      if (!clean) return [''];
      const words = clean.split(' ');
      const out = [];
      let current = '';
      words.forEach(word => {
        const candidate = current ? `${current} ${word}` : word;
        if (!current || measure(candidate, size, bold) <= maxWidth) current = candidate;
        else { out.push(current); current = word; }
      });
      if (current) out.push(current);
      return out.length ? out : [''];
    };

    const ops = [];
    let cursorY = 0;
    (lines || []).forEach(line => {
      if (!line) return;
      if (line.rule) {
        cursorY -= 3;
        ops.push({ type: 'rule', y: cursorY });
        cursorY -= 6;
        return;
      }
      if (line.gap) { cursorY -= line.gap * 5; return; }
      if (line.row) {
        const size = line.small ? 8 : 9.5;
        const lineHeight = size + 4;
        const right = String(line.row.right ?? '').trim();
        const rightWidth = right ? measure(right, size, !!line.bold) : 0;
        const leftMax = Math.max(20, contentWidth - rightWidth - 5);
        wrap(line.row.left, leftMax, size, !!line.bold).forEach((text, index) => {
          cursorY -= lineHeight;
          ops.push({ type: 'text', text, x: margin, y: cursorY, size, bold: !!line.bold, align: 'left' });
          if (index === 0 && right) ops.push({ type: 'text', text: right, x: margin + contentWidth, y: cursorY, size, bold: !!line.bold, align: 'right' });
        });
        return;
      }
      const size = line.double ? 16 : line.small ? 8 : 10;
      const lineHeight = size + 4;
      wrap(line.text, contentWidth, size, !!line.bold).forEach(text => {
        cursorY -= lineHeight;
        ops.push({ type: 'text', text, x: margin, y: cursorY, size, bold: !!line.bold, align: line.align || 'left' });
      });
    });

    const contentHeight = Math.abs(cursorY);
    const pageHeight = Math.max(50, contentHeight + margin * 2 + 6);
    const offsetY = pageHeight - margin;
    const pxWidth = Math.max(1, Math.round(pageWidth * scale));
    const pxHeight = Math.max(1, Math.round(pageHeight * scale));
    canvas.width = pxWidth;
    canvas.height = pxHeight;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pxWidth, pxHeight);
    ctx.fillStyle = '#000000';
    ctx.textBaseline = 'alphabetic';
    const toPx = pt => pt * scale;
    const toCanvasY = pt => pxHeight - toPx(offsetY + pt);

    ops.forEach(op => {
      if (op.type === 'rule') {
        ctx.fillRect(toPx(margin), Math.round(toCanvasY(op.y)), Math.round(toPx(contentWidth)), Math.max(1, Math.round(scale * 0.6)));
        return;
      }
      ctx.font = fontFor(op.size * scale, op.bold);
      const textWidth = ctx.measureText(op.text).width;
      let x = toPx(op.x);
      if (op.align === 'center') x = toPx(margin) + (toPx(contentWidth) - textWidth) / 2;
      else if (op.align === 'right') x = toPx(op.x) - textWidth;
      ctx.fillText(op.text, x, toCanvasY(op.y));
    });

    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
    const binary = atob(base64);
    const jpeg = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) jpeg[i] = binary.charCodeAt(i);
    const components = jpegComponentCount(jpeg);
    const colorSpace = components === 1 ? '/DeviceGray' : components === 4 ? '/DeviceCMYK' : '/DeviceRGB';

    const chunks = [];
    let total = 0;
    const pushBytes = data => {
      const bytes = typeof data === 'string'
        ? (() => {
          const out = new Uint8Array(data.length);
          for (let i = 0; i < data.length; i++) out[i] = data.charCodeAt(i) & 0xff;
          return out;
        })()
        : data;
      chunks.push(bytes);
      total += bytes.length;
      return total;
    };
    const content = `q\n${pageWidth.toFixed(2)} 0 0 ${pageHeight.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth.toFixed(2)} ${pageHeight.toFixed(2)}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`,
      `<< /Length ${content.length} >>\nstream\n${content}endstream`,
      `<< /Type /XObject /Subtype /Image /Width ${pxWidth} /Height ${pxHeight} /ColorSpace ${colorSpace} /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`
    ];
    const offsets = [];
    pushBytes('%PDF-1.4\n');
    objects.forEach((body, index) => {
      offsets[index] = total;
      pushBytes(`${index + 1} 0 obj\n${body}`);
      if (index === objects.length - 1) pushBytes(jpeg);
      pushBytes(index === objects.length - 1 ? '\nendstream\nendobj\n' : '\nendobj\n');
    });
    const xrefOffset = total;
    let xref = 'xref\n0 6\n0000000000 65535 f \n';
    offsets.forEach(offset => { xref += `${String(offset).padStart(10, '0')} 00000 n \n`; });
    xref += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    pushBytes(xref);

    const merged = new Uint8Array(total);
    let at = 0;
    chunks.forEach(chunk => { merged.set(chunk, at); at += chunk.length; });
    return new Blob([merged], { type: 'application/pdf' });
  }

  function buildPdfBlob(lines, paperWidth) {
    return linesNeedImagePdf(lines) ? buildImagePdfBlob(lines, paperWidth) : buildTextPdfBlob(lines, paperWidth);
  }

  function downloadPdf(lines, paperWidth, filename) {
    const blob = buildPdfBlob(lines, paperWidth);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `thermal-receipt-${paperWidth}mm.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return blob;
  }

  function openPdf(lines, paperWidth, filename) {
    const blob = buildPdfBlob(lines, paperWidth);
    const url = URL.createObjectURL(blob);
    const popup = global.open(url, '_blank');
    if (!popup) {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || `thermal-receipt-${paperWidth}mm.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return !!popup;
  }

  global.ThermalPrinter = {
    supported,
    status,
    connectSerial,
    connectUsb,
    connectBle,
    restoreSavedPrinter,
    printBytes,
    disconnect,
    explainError,
    buildEscPos,
    buildPdfBlob,
    downloadPdf,
    openPdf,
    asciiText
  };
})(window);
