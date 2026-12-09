(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.NBTParser = api;
  }
})(typeof self !== 'undefined' ? self : this, function (root) {
  var TAG = {
    END: 0, BYTE: 1, SHORT: 2, INT: 3, LONG: 4, FLOAT: 5, DOUBLE: 6,
    BYTE_ARRAY: 7, STRING: 8, LIST: 9, COMPOUND: 10, INT_ARRAY: 11, LONG_ARRAY: 12
  };

  function Reader(buffer) {
    this.view = new DataView(buffer);
    this.offset = 0;
  }
  Reader.prototype.u8 = function () { var v = this.view.getUint8(this.offset); this.offset += 1; return v; };
  Reader.prototype.i8 = function () { var v = this.view.getInt8(this.offset); this.offset += 1; return v; };
  Reader.prototype.i16 = function () { var v = this.view.getInt16(this.offset, false); this.offset += 2; return v; };
  Reader.prototype.u16 = function () { var v = this.view.getUint16(this.offset, false); this.offset += 2; return v; };
  Reader.prototype.i32 = function () { var v = this.view.getInt32(this.offset, false); this.offset += 4; return v; };
  Reader.prototype.i64 = function () { var v = this.view.getBigInt64(this.offset, false); this.offset += 8; return v; };
  Reader.prototype.f32 = function () { var v = this.view.getFloat32(this.offset, false); this.offset += 4; return v; };
  Reader.prototype.f64 = function () { var v = this.view.getFloat64(this.offset, false); this.offset += 8; return v; };
  Reader.prototype.str = function () {
    var len = this.u16();
    var bytes = new Uint8Array(this.view.buffer, this.view.byteOffset + this.offset, len);
    this.offset += len;
    if (typeof TextDecoder !== 'undefined') return new TextDecoder('utf-8').decode(bytes);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return s;
  };

  function readPayload(reader, type) {
    switch (type) {
      case TAG.BYTE: return reader.i8();
      case TAG.SHORT: return reader.i16();
      case TAG.INT: return reader.i32();
      case TAG.LONG: return reader.i64();
      case TAG.FLOAT: return reader.f32();
      case TAG.DOUBLE: return reader.f64();
      case TAG.BYTE_ARRAY: {
        var n = reader.i32();
        var ba = [];
        for (var i = 0; i < n; i++) ba.push(reader.i8());
        return ba;
      }
      case TAG.STRING: return reader.str();
      case TAG.LIST: {
        var et = reader.u8();
        var ln = reader.i32();
        var list = [];
        for (var j = 0; j < ln; j++) list.push(readPayload(reader, et));
        return list;
      }
      case TAG.COMPOUND: {
        var obj = {};
        while (true) {
          var t = reader.u8();
          if (t === TAG.END) break;
          var name = reader.str();
          obj[name] = readPayload(reader, t);
        }
        return obj;
      }
      case TAG.INT_ARRAY: {
        var ia = reader.i32();
        var arr = [];
        for (var k = 0; k < ia; k++) arr.push(reader.i32());
        return arr;
      }
      case TAG.LONG_ARRAY: {
        var la = reader.i32();
        var larr = [];
        for (var m = 0; m < la; m++) larr.push(reader.i64());
        return larr;
      }
      default:
        throw new Error('Tipo NBT desconhecido: ' + type);
    }
  }

  function parseNBT(buffer) {
    var reader = new Reader(buffer);
    var type = reader.u8();
    if (type !== TAG.COMPOUND) throw new Error('NBT raiz nao e um Compound');
    var name = reader.str();
    var value = readPayload(reader, TAG.COMPOUND);
    return { name: name, value: value };
  }

  function isGzip(buffer) {
    var b = new Uint8Array(buffer);
    return b.length >= 2 && b[0] === 0x1f && b[1] === 0x8b;
  }

  function gunzip(buffer) {
    if (!isGzip(buffer)) return Promise.resolve(buffer);
    if (typeof DecompressionStream !== 'undefined' && typeof Blob !== 'undefined') {
      var stream = new Blob([new Uint8Array(buffer)]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(stream).arrayBuffer();
    }
    if (root && root.pako && root.pako.ungzip) {
      var out = root.pako.ungzip(new Uint8Array(buffer));
      return Promise.resolve(out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength));
    }
    return Promise.reject(new Error('Sem suporte a gzip neste navegador (inclua pako).'));
  }

  return { parseNBT: parseNBT, gunzip: gunzip, isGzip: isGzip, TAG: TAG };
});
