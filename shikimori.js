(function () {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c),
        u = i.value;
    } catch (n) {
      return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function () {
      var t = this,
        e = arguments;
      return new Promise(function (r, o) {
        var a = n.apply(t, e);
        function _next(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
        }
        function _throw(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
        }
        _next(void 0);
      });
    };
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = "function" == typeof Symbol ? Symbol : {},
      n = r.iterator || "@@iterator",
      o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return _regeneratorDefine(u, "_invoke", function (r, n, o) {
        var i,
          c,
          u,
          f = 0,
          p = o || [],
          y = !1,
          G = {
            p: 0,
            n: 0,
            v: e,
            a: d,
            f: d.bind(e, 4),
            d: function (t, r) {
              return i = t, c = 0, u = e, G.n = r, a;
            }
          };
        function d(r, n) {
          for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
            var o,
              i = p[t],
              d = G.p,
              l = i[2];
            r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
          }
          if (o || r > 1) return a;
          throw y = !0, n;
        }
        return function (o, p, l) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
            i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
            try {
              if (f = 2, i) {
                if (c || (o = "next"), t = i[o]) {
                  if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u = t.value, c < 2 && (c = 0);
                } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                i = e;
              } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
            } catch (t) {
              i = e, c = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
        return this;
      }), t),
      u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
      return this;
    }), _regeneratorDefine(u, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: f
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  // Shikimori 1.1.4, 2026-12-14. Shared Worker contract for independent clients.
  var SHIKIMORI_WORKER = 'https://shikimori.waterfaq.workers.dev';
  // An offline copy of the default popular catalog, with small inline posters.
  var SHIKIMORI_SNAPSHOT_DATE = '14.12.2026';
  var SHIKIMORI_SNAPSHOT = [{"id":"16498","name":"Shingeki no Kyojin","russian":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432","licenseNameRu":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432","english":"Attack on Titan","japanese":"\u9032\u6483\u306e\u5de8\u4eba","kind":"tv","score":8.58,"status":"released","season":"spring_2013","airedOn":{"year":2013},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"1535","name":"Death Note","russian":"\u0422\u0435\u0442\u0440\u0430\u0434\u044c \u0441\u043c\u0435\u0440\u0442\u0438","licenseNameRu":"\u0422\u0435\u0442\u0440\u0430\u0434\u044c \u0441\u043c\u0435\u0440\u0442\u0438","english":"Death Note","japanese":"\u30c7\u30b9\u30ce\u30fc\u30c8","kind":"tv","score":8.62,"status":"released","season":"fall_2006","airedOn":{"year":2006},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"5114","name":"Fullmetal Alchemist: Brotherhood","russian":"\u0421\u0442\u0430\u043b\u044c\u043d\u043e\u0439 \u0430\u043b\u0445\u0438\u043c\u0438\u043a: \u0411\u0440\u0430\u0442\u0441\u0442\u0432\u043e","licenseNameRu":"\u0421\u0442\u0430\u043b\u044c\u043d\u043e\u0439 \u0430\u043b\u0445\u0438\u043c\u0438\u043a: \u0411\u0440\u0430\u0442\u0441\u0442\u0432\u043e","english":"Fullmetal Alchemist: Brotherhood","japanese":"\u92fc\u306e\u932c\u91d1\u8853\u5e2b FULLMETAL ALCHEMIST","kind":"tv","score":9.11,"status":"released","season":"spring_2009","airedOn":{"year":2009},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"30276","name":"One Punch Man","russian":"\u0412\u0430\u043d\u043f\u0430\u043d\u0447\u043c\u0435\u043d","licenseNameRu":"\u0412\u0430\u043d\u043f\u0430\u043d\u0447\u043c\u0435\u043d","english":"One-Punch Man","japanese":"\u30ef\u30f3\u30d1\u30f3\u30de\u30f3","kind":"tv","score":8.47,"status":"released","season":"fall_2015","airedOn":{"year":2015},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"38000","name":"Kimetsu no Yaiba","russian":"\u041a\u043b\u0438\u043d\u043e\u043a, \u0440\u0430\u0441\u0441\u0435\u043a\u0430\u044e\u0449\u0438\u0439 \u0434\u0435\u043c\u043e\u043d\u043e\u0432","licenseNameRu":"\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043b\u044c \u0434\u0435\u043c\u043e\u043d\u043e\u0432: Kimetsu no Yaiba","english":"Demon Slayer: Kimetsu no Yaiba","japanese":"\u9b3c\u6ec5\u306e\u5203","kind":"tv","score":8.39,"status":"released","season":"spring_2019","airedOn":{"year":2019},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"31964","name":"Boku no Hero Academia","russian":"\u041c\u043e\u044f \u0433\u0435\u0440\u043e\u0439\u0441\u043a\u0430\u044f \u0430\u043a\u0430\u0434\u0435\u043c\u0438\u044f","licenseNameRu":"\u041c\u043e\u044f \u0433\u0435\u0440\u043e\u0439\u0441\u043a\u0430\u044f \u0430\u043a\u0430\u0434\u0435\u043c\u0438\u044f","english":"My Hero Academia","japanese":"\u50d5\u306e\u30d2\u30fc\u30ed\u30fc\u30a2\u30ab\u30c7\u30df\u30a2","kind":"tv","score":7.82,"status":"released","season":"spring_2016","airedOn":{"year":2016},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"11757","name":"Sword Art Online","russian":"\u041c\u0430\u0441\u0442\u0435\u0440\u0430 \u041c\u0435\u0447\u0430 \u041e\u043d\u043b\u0430\u0439\u043d","licenseNameRu":"Sword Art Online","english":"Sword Art Online","japanese":"\u30bd\u30fc\u30c9\u30a2\u30fc\u30c8\u30fb\u30aa\u30f3\u30e9\u30a4\u30f3","kind":"tv","score":7.23,"status":"released","season":"summer_2012","airedOn":{"year":2012},"snapshotPoster":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABELDA8MChEPDg8TEhEUGSobGRcXGTMkJh4qPDU/Pjs1OjlDS2BRQ0daSDk6U3FUWmNma2xrQFB2fnRofWBpa2f/2wBDARITExkWGTEbGzFnRTpFZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2f/wAARCAByAFADASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAABQYAAwQCAf/EADMQAAIBAwIFAgUDBAIDAAAAAAECAwAEERIhBRMxQVFhgQYiMpGhFHHRI0KxwSRiM1Lx/8QAGQEAAgMBAAAAAAAAAAAAAAAAAAMBAgQF/8QAIBEAAgIDAQEAAwEAAAAAAAAAAAECEQMSITFBIjJRYf/aAAwDAQACEQMRAD8ARsZrsJ8m7qBjVjP4/euKsZ2mkDPvkgEgdauVONXgAbY6VzV8tvLGupoXRfJBqsoVAJGx6GgDu2tpLmTRGMkbk+K0T8MlhjMmVZR1x2rZ8NMkV1rlwE1KCW6e9NvxOtqvD0VZIizD6YwNxjcjFH2g+NiBoRcfMTkZbA6HxXAGogEkCikPDHnQBMBerO3RR5NEYuF2kBWURM8uPljcjB/7Edh6VbVlU7F1oWT6lI/cYqs0/wB1wvmcGN5JBGbrl8sZxjwG+1Jc1m8Z3xn0NGrBSMIJAI7Ginw+gN82QCVTI8D1oVWixnkt7lJImw2cfvVGrVDIunY0XoMsDxBNepCf4oHbWkgAjmg1NnZCMfntRlZtEbNIxY6ckjoPQVo4fw6e6uVlnjMEbjVrffftt2pWNyVoflUZU2y34c4LbTRy/rmTmspWOFR9HqPJrVdcMgvLYxsi289rC6llOFBUjHt/NWpw3lyiUTJIsZy3LJDL6gUN4xxKSDmRFea5fEkmcathgY79AaspP1inGPkWYIDLbwY5eZDuAPpHqf4oYl9JHe67nU41ZZc4z70Qn1xMNcpLEYIHbz+f8UMulaRCWOWU7HHUYqYZdmWy4NI38D0PFJeM8L4jC+F5UaywovRQp3A9qWnlJ70U+F3xxpYiQUmRoifIIoRIhjldD1UkGmWzOkUg4zjvtR74a4Vzke9kxpXKoMdT5oLDC00yRr9TkAU58NEUNsbeENIYQVXT1J6n/dKyNpUh2NW7L7mxtTBrlh1YGQw2Jx1rbAsM0SX0uVVvoGs9Btn3rqbhtzLYxgTclcnWpAPXx370F424kkt7KB8R28ROD1YgDAowxa9DM74grePHBbTvcS/0HAKaNiP2PnpS1xK7HFLhZIQyOo+liN8d81suL2O4+HX5sgKs6RoOjKQBk48V1dcJ4avD2vbCbnGMLqXGD46e4+1Mm+0Kxquh+yiiuLCNmK6ZEEhKnv3H7UmXAil5skkalNTBNJx3zn7Vs4Xcl7SaIzEaQMAnZh396G8Qt5bW5cJq5YbHXb0pEY2zTKeq6rRxw8rbcXtnQ9H33zXHG4uTxq7TxKT996sshDJdK8kvLVPnY6SWO/T1qcbmivbx7yLUOY2CpHgdaffaMy/pkt3NvcpKgyVORRi2uJbTiDXER0suGwR3xuCKGyQPGGDIPDf9TV9ikslwI40LNIuFXt71Lin1hGdDXN8TSNBHzIYV175WTUG9Bt1oYbaZf+c15HMXkB/T466v7c+KK2XC+TaxQzwxXDqS2X6A+n2FWXHDwwMscUfPXZBuFDDfesspK+GvGmo9FPjGEuY441CgajgLg9a9u7l1s44nB5Slht2zg1TecyS5nE6kTqVGMdNt6txzOHnbcHcYp1coW5VNtBLgXBEvoRNdSERt/wCNE2DY21Gjb8BsCm8R1D+8Eis3A7uOLg9qojY6Y2HyjfOqjETz3PDFkSHTIxA5b+Ae/rijwv8ABI4rZXNnfPGkEWkMNDjYMDuOtC5tbJqcgsxzt2pg+K2M92tuiO0o21Dod8EfcUOu+Fz2UCc5dJJ2B69KZFWZpuuGZ1OTnqaY/he2VInmbDM2y56Aefx+KA6R0xTPwZ0EMcUcilyV07EYPrUZb14VwtbdCkUUtwrIZDHzNgQfpX+asHNhCxGTmBcgs3U7V1aQXI4f/Uwk4LEZGr9vxQ39XK8BluIjCULZ7B1G+rHbpjFZqo13fopX8jyX81xrB57F8eBkgfgfmvbPmMjlm1IA2R0PQbisk0gDFhsvj/VaYGYW4KkqxJAx2yK0UZwlwx5YZUwXEQ1YZ+i7YG/TGQKZYeN823BWCUyIucKcqT6nxS5wy7FtZAMW5p2JJ7f/AGjNrEBxGGMQRpI8IfAyuo47481DpmiUJRSsCXE8qzl5QJJy5cHGw36Y/wBVnujLMA8jHJJxnoB6UY4ghikRpIBHrGSMY9s+3ihc4SWbEeMZyMA/anxqjnzb2MYO/XGaJcMn/SzidVPyrr36EihYYYHmtNvKRBIGOwGB7neqT/VlsfJpjrb8dspYBLzUjJ+pGOGB8YoF8TcSE9o7RZ0SERg+R1J9PFBmjWVmY9AfqHeiiT/p+G3KxqXm5WwxnyMCkONOjVGW0bFVo9UmSduwrVqKwREd2ya1LwUrwZbiRys4Gpk6/L/NYrho1iiCMWOCDkYwdqvZSghE4ieHUoYKwLKf7gDuKbJfiezEDSpExdV2DADHvSsb5l0mWNWG3zKBn3q4XlrOABHq9MYNU3/w0z/Oul15xw8b0khI+XnOOuKyanfMirv/AOw2wetdm3hIL2sm3dTuD6VUzrkggxrnGRuPemwyJqjDkxNOwbFMkkv9VioOfpXO/YVrMOgKnMRX0gyLI2nBJ6D2AoKkxVgysVYbgjtXaTrzFMuWXPzYO5qG+E6jAEijWFmYspVWKgjIJ6+3irnkghlIjuG52dTiVgNIwNs0CW/TTGGEmVGCdX2xVZuojuyuWIbJJ6knao4WTYxy3CG3DGVfmBDAn1Iz+1DLPh8M6yvPOVSLUflXIOBtg9/2oalxGUVZtbBW6A7ae4qC5CxgRlk6hsNuwJ6fajlk9r0JErJBzwzxoFxzJBp1N4A7j/FWXFvai3jkhl+Zn0EvsM46jYbUIkuIZNmEpCkBMtnSvcf5qfqkdNMvMfSulCW+nr+OlRSJuQWlVYrhYojNJcGMNrjXKsx3Ax4x3qm6lGsprUyqBq09M+PXFYXvSXfQzhSukZbfGOlZi+DselRS+EpuulVe1KlSQSvKlSgD2pUqUAjzvUqVKAJXpqVKAP/Z"},{"id":"11061","name":"Hunter x Hunter (2011)","russian":"\u041e\u0445\u043e\u0442\u043d\u0438\u043a \u0445 \u041e\u0445\u043e\u0442\u043d\u0438\u043a (2011)","licenseNameRu":"\u0425\u0430\u043d\u0442\u0435\u0440 \u0445 \u0425\u0430\u043d\u0442\u0435\u0440","english":"Hunter x Hunter","japanese":"HUNTER\u00d7HUNTER\uff08\u30cf\u30f3\u30bf\u30fc\u00d7\u30cf\u30f3\u30bf\u30fc\uff09","kind":"tv","score":9.03,"status":"released","season":"fall_2011","airedOn":{"year":2011},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"20","name":"Naruto","russian":"\u041d\u0430\u0440\u0443\u0442\u043e","licenseNameRu":"\u041d\u0430\u0440\u0443\u0442\u043e","english":"Naruto","japanese":"\u30ca\u30eb\u30c8","kind":"tv","score":8.03,"status":"released","season":"fall_2002","airedOn":{"year":2002},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"40748","name":"Jujutsu Kaisen","russian":"\u041c\u0430\u0433\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0431\u0438\u0442\u0432\u0430","licenseNameRu":"\u041c\u0430\u0433\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0431\u0438\u0442\u0432\u0430","english":"Jujutsu Kaisen","japanese":"\u546a\u8853\u5efb\u6226","kind":"tv","score":8.48,"status":"released","season":"fall_2020","airedOn":{"year":2020},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"22319","name":"Tokyo Ghoul","russian":"\u0422\u043e\u043a\u0438\u0439\u0441\u043a\u0438\u0439 \u0433\u0443\u043b\u044c","licenseNameRu":"\u0422\u043e\u043a\u0438\u0439\u0441\u043a\u0438\u0439 \u0433\u0443\u043b\u044c","english":"Tokyo Ghoul","japanese":"\u6771\u4eac\u55b0\u7a2e-\u30c8\u30fc\u30ad\u30e7\u30fc\u30b0\u30fc\u30eb-","kind":"tv","score":7.79,"status":"released","season":"summer_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABELDA8MChEPDg8TEhEUGSobGRcXGTMkJh4qPDU/Pjs1OjlDS2BRQ0daSDk6U3FUWmNma2xrQFB2fnRofWBpa2f/2wBDARITExkWGTEbGzFnRTpFZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2f/wAARCAByAFADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAABAUAAwYCAQf/xAAyEAACAQMDAwIDBwQDAAAAAAABAgMABBESITEFQVETIgZhcRQyQoGRobEjwdHhFRbw/8QAGAEAAwEBAAAAAAAAAAAAAAAAAQIDAAT/xAAjEQADAAICAQUAAwAAAAAAAAAAAQIRIQMSMQQTIkFRcbHw/9oADAMBAAIRAxEAPwBSlm14JJFgEJOHU5wuO4A/ijI7OG0jPu9UnfbzXsl1Db4WaT8OPSU6mz3qsyvcRkqFgjHAc0jinhU8FIuEnfHOWv8AaBpZ55A6KNEaHUVHAoR7ya4lLHG/OBjaup0ZFZizHyfNUxuo288mqzLnRHkqb2tv7CLWYCYAEsDzmjntJJJWkWMYA4qmGIxIkgjCht1JPNGxdQULpk2J4I4NT5Xax1K+nXF8u+gd7cJcrJI2VOwx2q2K5+yXcYaPGJAwOcZU1VM+oc8b0NcXSSxqpGSvt1eF/wBUylvbM+RZxIR1zpV9GkrNblbUHWfcD6ZPf6Un6a5VpIWyGUEqfFaxupr1T4Vubd2X7VHHpZWONWO4rJzwzW4hutBVlwCrDH0P506eGc3Ik9foTF1BYfUIjDSschz4rQ2PSbbrcSxwGVvus852CeV8E/Ss/BYerdorZAH3vpW0a+i6B0u3ggLMjqSpf72+cn+Nql8ezx5LNcnRdvC0XS2NpZWMyxW8ZMUblNY1EhfOfoa+bRSllHpqTJuzMP8AFbifqdzMZ1+zs7YRsLvpUjJ/b+9Lvh/obWvXDNEY5rdCGRieUPIx57U+Sc4zgq6b8MX97bLM8iQq49gc710fhu9tvWN2QgRR6bpurMT38cfuK3MUa4zyDwuNh9KX/Ewkj6Bdvbga1TODuMdyPnS9mU6oxMSvcx7fnVMls0Lgru4OcYzRXRE9Rd+BtTWPpqz38Wt/Zn3DuRR95Ouos+nuZ9z6KoLGK5hS7Sw9N+RjIGRz/wC+VAdXDtNJJcjHqLpKj8OOMVqri9tllaIME9MgDsPpQt9ax3m5wwHA/wB0U86NyRhIAkjCYlAHt7+RQF9evOFHKx7LtuKIgmlNuYnQMW+de5hsyJQMAj3Bt8GlnhmV5B6j1tW9Tp/2EWr2yyK1xdLGSoCu34sbdtxtQ8bvAGubbUfRlID8FsHxS+aBLp55IH1s2+GOMHOTihdUyqIwXLSN9wck0+DnVKvBt7X4nhkgMk8biVV2WPfX/irEumk6RczdRRk+0ZQIPcFUjAFZ+H4c6lFZ/aFZBINzDy2P4z8qg6mL+1jsLzRDCCPcq7beR2+tJ1+0dMt4+QKiJ00D0riOdAxVnXj60fNeRqI545AJAeB2pXd27dGvynteNwHik2O3n+Rim8dlZdc6W720SwXsa5KocK35eD+1T9tOuxdc1Tx9PoXT3frzNLsFZtRXkA0Xb9T9O0KhPeoLA+ccUhCvHvvgc/Ku45CpDDseO1Xycy2X2l+zSqioXYg4UHnFa2y6ZGFSVwZUkQPqbbRkbj5/mKwUts1rHFPHMXBYgsikemwOwJ4zjfatR/2R/wDjjGFe4ymlmb2sCdu2c0jrQ0x+IU39uel/EMkCgiJ/co8A0TGi2/VLcpyxI1HnJBpfNfXF7Lbi8dWaP2B8AEr9e9ddQd4ijZxLGcg+ccGnT+ODnuXPImhvbX8tlJ6kbncYYeaXdUlSS69dMATDUQOzd/3/AJqPP6kYcADUM47DNKbqZhLpOxXIpJ0zqew1ZdRTX7lThTwKvs7uW0uFnhbS4/QjxSyCbUd+aYW9tLOC0aFhxngU+hdjWcJ9ljuxGCs+cqPwsOR/ekl5G4jZ4gB5A8VoekWsz2lzZXKNGkgEkTtwHHz+YoXNsGdYWLquxcjAY/KnnFaZy8irifaVozqySFCqFjDq1FM7Z84q6KcoDhSJBwc170+0eQMwk0AjGfNXvbRxhVkkLMG2I5xSY0dSoGYvcf1COeduT5rm9LyIrnY0XLqjmMRIC8hsdq9uDDPYpoGmWP2sD+L5ihjQlU28sFsrk/ZwGGoD24rm+QTH1owdh7h/eubMBHaKQ6VbcGj45/T9qLoXwO/180vgqvAmjyGGPNPJ5dCKgIzgAV3LZ2dz6c0CmKUEF1A9jf4oSYlmPYjbPis2bDPBI0lwqh2EYYZCnY0+TpU56clyoHpHwdxvjNJI0EVtJKTgKAF8kmmnwjPNL1T0muNMBUloSdn2Ix++aMVh5F5eNVPUX9HuTP1mJA3pK+Wyo4wM/wAivfiGFLO/LIS4dQc+D3z9eaXWyFZm0uyTICyEeRyP0p4LiFrIyM41OQSDkljjmnmXbwhe6lCM3BlGk/h4+dXdOQPdqWwyEHKn6UdJDBJZzXskaM0YXIDFc527c1IYoBbRXMJEZ1acs3f5frTPjarqwOljYPeWmqIsmDpO2eaCaWWIDDZz5FMpgVDe48ZyR97HjeqfQgkt3YFc5HfBHkAVr4mmNO15KRfIp0tqU45G4NVT3ILn0zqHnireoqkzKQBGVXHGBtUhihWIBkQZO+Tk/rUP5LqHlpMDaZ5ThjsO1GWdw9ncRTRn3xkEVdcxwpaOqRKuN9QG9Lw21FbByQ4ezxnJYNn3eaLjbEao7KvjHO9LRJXjSHYiqzbl5RFIZyETKIkfTgAHUeB5NS1nSGD0zJli3AGdqCiuxHayxGGNzIwOthuoGdhRJlt5MNGltEMLkHVkEnfvviiuV57MNLsGSTQTQOIz/UA5bk+d+1CLIg4bLqM5oq56pbTROzWdoJGOoFc8A4xgd+9DR3MKMswS2zgkxlSe+Mb53IovlbeRZnqVTyG4TGc8k4PFdxSgxklRjAxk7nmo88JnZ5Y7WQZbOnUNWBt+tUX17FcrEsdskPprglT9761JlVTWwx5jNbOmQO23el+o1Tq+VTVQGu3byzmpUqVhCVKlSsYlSpUomJUqVKBiVKlSsY//2Q=="},{"id":"32281","name":"Kimi no Na wa.","russian":"\u0422\u0432\u043e\u0451 \u0438\u043c\u044f","licenseNameRu":"\u0422\u0432\u043e\u0451 \u0438\u043c\u044f","english":"Your Name.","japanese":"\u541b\u306e\u540d\u306f\u3002","kind":"movie","score":8.82,"status":"released","season":null,"airedOn":{"year":2016},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"25777","name":"Shingeki no Kyojin Season 2","russian":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432 2","licenseNameRu":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432 2","english":"Attack on Titan Season 2","japanese":"\u9032\u6483\u306e\u5de8\u4eba Season2","kind":"tv","score":8.55,"status":"released","season":"spring_2017","airedOn":{"year":2017},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"9253","name":"Steins;Gate","russian":"\u0412\u0440\u0430\u0442\u0430 \u0428\u0442\u0435\u0439\u043d\u0430","licenseNameRu":"\u0412\u0440\u0430\u0442\u0430 \u0428\u0442\u0435\u0439\u043d\u0430","english":"Steins;Gate","japanese":"STEINS;GATE","kind":"tv","score":9.07,"status":"released","season":"spring_2011","airedOn":{"year":2011},"snapshotPoster":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABELDA8MChEPDg8TEhEUGSobGRcXGTMkJh4qPDU/Pjs1OjlDS2BRQ0daSDk6U3FUWmNma2xrQFB2fnRofWBpa2f/2wBDARITExkWGTEbGzFnRTpFZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2f/wAARCAByAFADASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAABAUAAgMGAf/EADoQAAIBAwMBBQUGBAYDAAAAAAECAwAEEQUSITETQVFxgRQiYbHBBjJSkaHRMzRi4RUkQnLw8TVTsv/EABgBAAMBAQAAAAAAAAAAAAAAAAECAwAE/8QAHxEAAgICAwADAAAAAAAAAAAAAAECESExAxJBIkJh/9oADAMBAAIRAxEAPwBeUrMrRLrzVClddCmAjOQDkA99eyxKjkK4YDvFErLIiFVbgjBFYsmTmhRjDbXmKI2YqBOcBck0KMYBa3tUBmXd0zXpgdPvIwHxFdNoeiwTWYmlBJbpjwpW0lZhxgPaRRRnhlGT/Tik+qj2S+tpl6D3D6Hj9DTq3jWJTGucKcZJpT9pEJts7fusGz4DofpURhJcQhJmVWDAHhh0PxrMwEKp7nXcvB5FG3FuIwrKC6Fcn6igou2t1VbeWV4NpGyQcrwcYPXrgYNdHZ0hSvZ/CoYSoBI4PSiTLvfa6lQYQA+3cd+ec1Z2fsCAGyLsY45CcZ9Otbv+AA+zoh5o9OSNRE8lxMcKEXcR6VcdoJZGVAT2nuBsjgqDjI6c1hqVwilQ4eOWaNlVm5KnC9ceozSTlYUWsrw3F0iOjYdiu4qCAcE4OD8K6Ozu2toeyCg7eAAelcPosUcDQye+Lguw2q3cFPOP3p9JeXJ3Y7RVJiIGMkDPv/3qVXkbQ/hvFEjM23LkA47vCvdQjM8ZjC7twK/mP+qU2tzNcXRSQvHtm93C5DJgU9kY7SAMkc/lWqgHN2V8rTNazkFCOFbgKTW97YC2UEAEN8MilN5YmRYZoMJNsP3jxLg9PgfnTGwv21CwaKVgJ4CBg8FhjrTwlTM0Ydmp42r+VTskP+lfyrdgO8AetV9zON6j1rpwKZCBOm0CrlAi93kK97SIHG9SfCjP8RtFsZVuFO5F90KlLJpIyF19Pbx38KRcIQC469fOnF/a2sBiMcY27hu54IzXESsy3Tlmyc9c10UlwZ7PO7JKAnDeIB+hrnGD7GKEwkGHdIkjI5RRnrTSMpEQqDaD3Y6VyNtPc6jfXKrP7LGoMjt3UdaC+trn2e4uBNG8ZcOAcqM4x9aW1dByKLppI4Ywbk4Zc9mQeOetCQufaXcz8kEnGQSK0v7iTs0jYY2Lt9092c80BDJtVyRnAHQfGswx2g6S9wOG4p3osaX9mZGB3q5U4OKzvNH0cac+ow3DiJ0JQFgQzHu55zmq/ZvVbKxslhl3h5HLM2OBQhJqRXlacMIdQ2NvDKksqDCnGWJ4FJ3MElywZVCzZTI7s9Ka6hcbXmRiAoUYIPca5lJUjhaSRi/Ztwi9Tz41VuznWAK9H+ckKoEG4jjoOaJ0qXL7DkgnHw9a6Ya7aSvFavavHHIvDSAbc+Hx86KtPs5ptuBL2ZeVhuG5uB5CksIBpwg0+ce0YHbRqDuHGc99ezi5v55lsYk2bgGm3bQSPjReqm3a4RZI1dwDJjHJXvHzoG9k9hsnW3QzxnnYGI49KnFZsdvFCrT7SK8vnaSJ5QqDKqcgnx8qu/2cN3bPd2xEFsSMqRlsA4JH/O6q2kUcOne1HtUkbn3X2nGcAUfpuur2SWwwoiJKnPce4/nQ+wU8AevaV2Mdvb2sG3EfVTw+BkkegzWmnaO9raXImjV5mh3RuDkAdG9cGnN3qtjLeWnZzAGOQ5JBC42n86Gtb1HW5tI2aWMOgQxqRtVuTnwwfHuFO9m8M9Rt/apX2SoFVFBHh4fKgW06OWAxxIUDt2YkH+s+dGX0nZ2EjRqCVlIYsd23AGM+p6V5bNpi9ncSORcKBuRc9c8kDGOBWabBhaMtSmu77RvZZY1AjX35SOGA4GPPzp7pE8s2jwpMo3xKI2HQgjoRSa71KzFqgXUjJHEwKxGMckdM/Oj9JvEvA8tsd6GQIxx0HXPp9aPWkJ2s1v409vMjDMgQAc9Bj9/lSeSK4ls9luMspZD5Z4/TFM72ZZbu5kRgV3CMY/pHP6msNKkBe5XwcH8xQCJftLIypb2o6tgHHp+9XkhiW+t1ES479o5PIH71jqcUlxrIcKxgjK844GK3itpbq4M6SBFQ4BzzkD+9SfxlTK7jgvBYW99r10sbsbWzUjd4uf2waDjvHtkFvCy7LqVWfxI86O0xo9JsWt3PaSSMWlcA9SPlSPdzCPwtgHyqjAl2bR00midlZTtHJumlcyNgc7epA8fL4VfRdRt7qGOFYsSxoSzlR3n+9JraKbWJQLm+kCqoGEXbkHP7GmGkWbad7S0oxk+7zn3R3/8APCn3gk8Bs9pabmYQx7mB52iiNJuFhjuAqj3F3ADvNLUn7TcxPCjYPPvonRv4c8jf+zA9Ofr+lNNYEg8g+rdtZxwJAu/qZMDqe8/nWWkz5uphvXcyAsB3EVj9qJJGESpKUBJ3Y7+lLdB9zUXYMTuTmpXkr4ENdHLx5yJMOP1q9pddnp7tvAIDkefNC6zHHbxRbdwzld2c4pTqCLHqM6RjCK+1RSyjbsKdKiz6ndujRmZgrcsFAGa2t8mGI+B+tDXtv7LeNF3hFz5kAmtrd8w4/CRTMfj2PbKUQGFiDtO4cDPTkf8A0aOE3tFvIGDR7srz1x40ptPaVWNk2mPJPJ8f+qPZzz/tNEnLbF/tV7bW7K9ujsjFSQ+PXFdJCTDZRIRhtuWA8T1pPuEl2gPRiM0xnlzWtvYKS0IftK4kmjUsQFHOPiaz0dQt4xH4aH1qXtLuTnpgURozbmZv6aX0PhprnNvFn8ZpVNzq755zP9alSmYC+uf+Zn9KytvuP5ipUoMrDY/sP5NPX51dye3QZ42N9KlSj4TltnkP85F6fKjpPvVKlAzOT1D+NN/uPzo7QvuN5fvUqUH4Y//Z"},{"id":"1735","name":"Naruto: Shippuuden","russian":"\u041d\u0430\u0440\u0443\u0442\u043e: \u0423\u0440\u0430\u0433\u0430\u043d\u043d\u044b\u0435 \u0445\u0440\u043e\u043d\u0438\u043a\u0438","licenseNameRu":"\u041d\u0430\u0440\u0443\u0442\u043e: \u0423\u0440\u0430\u0433\u0430\u043d\u043d\u044b\u0435 \u0445\u0440\u043e\u043d\u0438\u043a\u0438","english":"Naruto Shippuden","japanese":"-\u30ca\u30eb\u30c8- \u75be\u98a8\u4f1d","kind":"tv","score":8.29,"status":"released","season":"winter_2007","airedOn":{"year":2007},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"33486","name":"Boku no Hero Academia 2nd Season","russian":"\u041c\u043e\u044f \u0433\u0435\u0440\u043e\u0439\u0441\u043a\u0430\u044f \u0430\u043a\u0430\u0434\u0435\u043c\u0438\u044f 2","licenseNameRu":null,"english":"My Hero Academia Season 2","japanese":"\u50d5\u306e\u30d2\u30fc\u30ed\u30fc\u30a2\u30ab\u30c7\u30df\u30a2","kind":"tv","score":8.04,"status":"released","season":"spring_2017","airedOn":{"year":2017},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"21","name":"One Piece","russian":"\u0412\u0430\u043d-\u041f\u0438\u0441","licenseNameRu":"One Piece","english":"One Piece","japanese":"ONE PIECE","kind":"tv","score":8.72,"status":"ongoing","season":"fall_1999","airedOn":{"year":1999},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"35760","name":"Shingeki no Kyojin Season 3","russian":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432 3","licenseNameRu":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432 3","english":"Attack on Titan Season 3","japanese":"\u9032\u6483\u306e\u5de8\u4eba Season3","kind":"tv","score":8.65,"status":"released","season":"summer_2018","airedOn":{"year":2018},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"28851","name":"Koe no Katachi","russian":"\u0424\u043e\u0440\u043c\u0430 \u0433\u043e\u043b\u043e\u0441\u0430","licenseNameRu":"\u0424\u043e\u0440\u043c\u0430 \u0433\u043e\u043b\u043e\u0441\u0430","english":"A Silent Voice","japanese":"\u8072\u306e\u5f62","kind":"movie","score":8.93,"status":"released","season":null,"airedOn":{"year":2016},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"38524","name":"Shingeki no Kyojin Season 3 Part 2","russian":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432 3. \u0427\u0430\u0441\u0442\u044c 2","licenseNameRu":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432 3","english":"Attack on Titan Season 3 Part 2","japanese":"\u9032\u6483\u306e\u5de8\u4eba Season3 Part.2","kind":"tv","score":9.06,"status":"released","season":"spring_2019","airedOn":{"year":2019},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"19815","name":"No Game No Life","russian":"\u041d\u0435\u0442 \u0438\u0433\u0440\u044b \u2014 \u043d\u0435\u0442 \u0436\u0438\u0437\u043d\u0438","licenseNameRu":"\u041d\u0435\u0442 \u0438\u0433\u0440\u044b \u2014 \u043d\u0435\u0442 \u0436\u0438\u0437\u043d\u0438","english":"No Game, No Life","japanese":"\u30ce\u30fc\u30b2\u30fc\u30e0\u30fb\u30ce\u30fc\u30e9\u30a4\u30d5","kind":"tv","score":8.03,"status":"released","season":"spring_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"31240","name":"Re:Zero kara Hajimeru Isekai Seikatsu","russian":"Re:Zero. \u0416\u0438\u0437\u043d\u044c \u0441 \u043d\u0443\u043b\u044f \u0432 \u0430\u043b\u044c\u0442\u0435\u0440\u043d\u0430\u0442\u0438\u0432\u043d\u043e\u043c \u043c\u0438\u0440\u0435","licenseNameRu":"Re:Zero \u2014 \u0436\u0438\u0437\u043d\u044c \u0441 \u043d\u0443\u043b\u044f \u0432 \u0434\u0440\u0443\u0433\u043e\u043c \u043c\u0438\u0440\u0435","english":"Re:ZERO -Starting Life in Another World-","japanese":"Re:\u30bc\u30ed\u304b\u3089\u59cb\u3081\u308b\u7570\u4e16\u754c\u751f\u6d3b","kind":"tv","score":8.26,"status":"released","season":"spring_2016","airedOn":{"year":2016},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"1575","name":"Code Geass: Hangyaku no Lelouch","russian":"\u041a\u043e\u0434 \u0413\u0438\u0430\u0441: \u0412\u043e\u0441\u0441\u0442\u0430\u0432\u0448\u0438\u0439 \u041b\u0435\u043b\u0443\u0448","licenseNameRu":null,"english":"Code Geass: Lelouch of the Rebellion","japanese":"\u30b3\u30fc\u30c9\u30ae\u30a2\u30b9 \u53cd\u9006\u306e\u30eb\u30eb\u30fc\u30b7\u30e5","kind":"tv","score":8.71,"status":"released","season":"fall_2006","airedOn":{"year":2006},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"23273","name":"Shigatsu wa Kimi no Uso","russian":"\u0422\u0432\u043e\u044f \u0430\u043f\u0440\u0435\u043b\u044c\u0441\u043a\u0430\u044f \u043b\u043e\u0436\u044c","licenseNameRu":"\u0422\u0432\u043e\u044f \u0430\u043f\u0440\u0435\u043b\u044c\u0441\u043a\u0430\u044f \u043b\u043e\u0436\u044c","english":"Your Lie in April","japanese":"\u56db\u6708\u306f\u541b\u306e\u5618","kind":"tv","score":8.64,"status":"released","season":"fall_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"36456","name":"Boku no Hero Academia 3rd Season","russian":"\u041c\u043e\u044f \u0433\u0435\u0440\u043e\u0439\u0441\u043a\u0430\u044f \u0430\u043a\u0430\u0434\u0435\u043c\u0438\u044f 3","licenseNameRu":null,"english":"My Hero Academia Season 3","japanese":"\u50d5\u306e\u30d2\u30fc\u30ed\u30fc\u30a2\u30ab\u30c7\u30df\u30a2","kind":"tv","score":7.97,"status":"released","season":"spring_2018","airedOn":{"year":2018},"snapshotPoster":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD//gA7Q1JFQVRPUjogZ2QtanBlZyB2MS4wICh1c2luZyBJSkcgSlBFRyB2NjIpLCBxdWFsaXR5ID0gOTQK/9sAQwARCwwPDAoRDw4PExIRFBkqGxkXFxkzJCYeKjw1Pz47NTo5Q0tgUUNHWkg5OlNxVFpjZmtsa0BQdn50aH1gaWtn/9sAQwESExMZFhkxGxsxZ0U6RWdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dn/8AAEQgAcQBQAwEiAAIRAQMRAf/EABsAAAIDAQEBAAAAAAAAAAAAAAQFAAMGAQIH/8QAOBAAAgEDAwIEBQIDBwUAAAAAAQIDAAQRBRIhMUETUWFxBhQiMoGRsSPB0RU1UmJyoeEHNEJz8P/EABgBAAMBAQAAAAAAAAAAAAAAAAACAwEE/8QAIhEAAgICAwABBQAAAAAAAAAAAAECERIhAyIxQQQTMlGR/9oADAMBAAIRAxEAPwDMhEdlKEjnle4q9Zw8vhkcdj60K0gBBBAOfuFFRRxvy68mmQEuLMj60PuKs0y8aKZWY5APOT1qAMC8WSwK5GaEClJCo5raA3lvb79RtGQ5CkyEgdtp/qKI1OQnUoAPqCKXIz07f0pf8N3p2wMx4ZfCOe3l/SjrtVGki4AxLuJY9ySSDXK1torekDKzRxGNRjPLGqlvkjY+ICR3/wA3/FWoph01GlBaaY5C+S10aVNJGZCiqeoU9axgXQ3xvQVICxLxtJ2j29faroL3w38GK3y48yFApNfBoLSANGcPKzemMYH86MWZw8Tg7W8NdxC5J8jz6YrH5YUYW4gZJQpUhydpD8Vqo9Gso9JDsWkIA3SA4A45xSLT78XmrRTXWdq/aq9Sewom41m6up5LaLbDliB3wpHKnsRkZqjb8HnFN2gdZ41neLfueNsAkYyKsmtctuTBGefzVc1g9pIJGZJd/wBLnGOR5VbbMYw0bZJ7V18TyRFqg608ZdMYQD688Zp1KjGxsrd2GHG+Rgf1/nQljEEt1OD7DzojUrW5F3HDb9XjAHP2Dv8Azrkmu7ZTLriEaZdR3E0l1IFjhjAVGY9OcDmrNZ1C4tVdbKITShRx/hz3qo6bAuly2EkiMsi4bLAEHsaRTXYs7KYQXGyQLt2ygllI4xnHPoaIoVgg1y+u7UQzlSFYlWC4VvzVx+IZFu9s0QSIgKMHkYAFeNP1VL6+sxqShjEvhokafcScDI6CvPxLpDx3BmtFD23XcGzj09uDRJKysHFxqtiAMAMLnHai7a4kSWOMDZLE+7ft5Ud80Npswgu4pZofFjQ5wft/NNLe5XUNXZ0hVUZSuEXAxTtWqJxk7tsYXLG4n8KIRzY+sSL3x2/SpHag3P1YUjnBpz/Z0VrausSF5AmQoOO/n3pTHfGCQb8SKvGDwarwrCNEp8iyHFshCDbyQQf96JurY3xN1GDg4C5/8fcelCWN/HJFu4UdACRycc/im+mQyxxFmGBI7Pt7qO364zUJO50UXlgd5bQ2WizXGCXWI4IOCSfOs1r1ha/MWlvbT7Gmwsmeint7VptWvTAk6MiO3SONskuSOwrMavbXU9hJOLe38UMjExy/VGFGMEd/xW1bMyoG1/Rk0ZbQJIWlZSWcHHP/AMaL0aNZfhS8UNIzICdhbj0xjn8VbPJaakVbUbhop4Gw0YH3E4+00nW6kh0meW0naMRzYaMdGVuhPt0rXFsZSikhRbRSTSKkfc4Az1Na/QdPfT76WO4TDKoyV6L9OazthE3zkcv0oiuCWPAAz3rcXFu00k19FKPAxkN2cenpjvT6RF2wfUJ7i1KSJgxj7j5Anj8Un1CBUh8SP0Zj5Z6e48jV1zqETvFDeF8bwSFHJTHf2ptcw202kSxW8kcjRoduGB4zkUzkJGID8PyiDNy6qVUbCSPt7/uBTzSdcXU5pCT4aqPpQ9/M0m0raNKkbxgyr9w/wY6gjzqvQdc0+2TMkssUmSXDDcjeftXLK8+p1xx+129+D18Sa3NFdEJtRom6x8lvKkkWqzR2sjRtt8Ug4PmM4FXXViuqtPJYSmYGX+FGoI9ec96Tv8xEWtpIznOMEdvSrJnI4P0LS4Op+L8y5eb7gVTPHckj+dASXMiQyxIcRyYDDzwc1bpfhLcsZZWiXHGM8n1x2oqSysY4nM134rnlEhGQPUk/tVMtUPdHdGvI7rWbdZ4o1tI2LtFjIbg4z584rTahra3cIJXZbM/hoB1cDlz/ALBfzWFWLwzu8QqR3HFM7jUYZbW2W2jkjeNCj7m3KB/l8vOpSi2xkyqfW7r56aYpGUkJVoyoKkZ6f81rdHNhqMUcwtliRhnHQqenWsJMw8MgfrWn+C7uKaCS1lUGSJSyEsFBBPTPvn9aJLVIF6NHsrZbW7sbZiEbOCpyc9fzSy7+C5Laz8VdQj3HkK6EA+XNPLiRGWSWGMRsPLsDxn25zXLu6XS4Glvolk3ukCJnnbjqP3pE2noek1sWaDdXmm2xS6ight4W3tMWwWHkCOpq7UbiDUo1+TgZZWB8QsAeOvXzq+8tLG6a4s1l3FNu+GRgDzyNvqKAnN7YSQRxIkkcDAnafqfHTI9PTuKaNP0yVxWgG9+GZoJYLNSDM8e/0z3A88UJc6Hf6eQ5COqc/Vjj3FOm1b+0tVjGoRRIEX6FkB5b15B7mgtd1OBIWtbcK7BgS0YwntTNtaJxSey+8+E4XhFxayeNE3IeN80u1LSLm3tES3s2bnLuOWHpjsP3of4f1p9JnYHLRNghewbPXH60y1G9jOtXFpdPKAshMM8fLIDyB6jmlVpj6OzfB4TRVvBcN44UF0cDaSewNJIWm029SVEIkU4KdNw8q2vxBfm40IiC2njWM7pSV2AYz581VFdWcJtxBauXjKKS6HJLA4AJ8yeKxcq/Y6gmvSyxuZ72NnbT54EKBRvI+rOB3rQOlndxrG6KwAwFccjFZq71m7WBpoI4DEk2xwv1urZyeOAf1q621iWSFnezaRTtY7AQxzwDtbtx2NKpwTuzWk1RzXNItpLktkeNGfFI3YLL3B8vf286U3N0LK0R5XaeUfZu44z38+tMi+kpdGaVWhnJAlSTP1EHByKyFxdiSRsgkHz5p1UtmW4Kl8lV1Obq4eaX6nc814MeV3L0Hfyry3GOMZ7VzlgASdv+1UslWys8Uw+eaa5t5p9pkXYpI6sFPGfXFLzXASv9awDf6rq1sNPb+KHKSEsilS23JwQCeRQ0l/Ct7FefPWsttiLbblizxEYBKjsetYtTuOCQo9qaaVqD6Y5MSo6tjcHGc/ntXJH6OKVJjZD25uLOCykgttQDvcTfW6RnCRk85qTz27mOzi1C3W3WCNXmlVhuKvnC+te4C/xBGflomiEWGcbsknsB/WnmpaWdUsIFSXYyjBZ+uKSPDbqy01jFChtQtLyZGW7WNHWUSN4qqQhc8FSDnPlShbSG/eGXwYo4JGZm/iJkJyc8YOfetPb/AAvY2CPc3CveSopY7uc4Hl3rF67qcV9fGSK0jt0AwqKoH5q0ODD8WRbKylikrSGWSWMMdiFcZHbJq5buO+DRzou1UOzAxt46ClvzDkc4I8iOKN0bTZ9XvhDYgLIFLMWbAUVcVCw15apUrQOUTb/ZUqVqA+g/A/8Adsn+qn1t9g92/c1KlQj6W5Pf4WHofavj19/3cn+o1KlWIlFar/pr/f8AN/6D+4qVKAP/2Q=="},{"id":"4224","name":"Toradora!","russian":"\u0422\u043e\u0440\u0430\u0434\u043e\u0440\u0430!","licenseNameRu":"\u0422\u043e\u0440\u0430\u0414\u043e\u0440\u0430!","english":"Toradora!","japanese":"\u3068\u3089\u30c9\u30e9\uff01","kind":"tv","score":8.03,"status":"released","season":"fall_2008","airedOn":{"year":2008},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"32182","name":"Mob Psycho 100","russian":"\u041c\u043e\u0431 \u041f\u0441\u0438\u0445\u043e 100","licenseNameRu":"\u041c\u043e\u0431 \u041f\u0441\u0438\u0445\u043e 100","english":"Mob Psycho 100","japanese":"\u30e2\u30d6\u30b5\u30a4\u30b3100","kind":"tv","score":8.49,"status":"released","season":"summer_2016","airedOn":{"year":2016},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"40028","name":"Shingeki no Kyojin: The Final Season","russian":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432: \u0424\u0438\u043d\u0430\u043b","licenseNameRu":"\u0410\u0442\u0430\u043a\u0430 \u0442\u0438\u0442\u0430\u043d\u043e\u0432: \u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u0441\u0435\u0437\u043e\u043d","english":"Attack on Titan: Final Season","japanese":"\u9032\u6483\u306e\u5de8\u4eba The Final Season","kind":"tv","score":8.79,"status":"released","season":"winter_2021","airedOn":{"year":2020},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"20507","name":"Noragami","russian":"\u0411\u0435\u0437\u0434\u043e\u043c\u043d\u044b\u0439 \u0431\u043e\u0433","licenseNameRu":"\u0411\u0435\u0437\u0434\u043e\u043c\u043d\u044b\u0439 \u0431\u043e\u0433","english":"Noragami","japanese":"\u30ce\u30e9\u30ac\u30df","kind":"tv","score":7.94,"status":"released","season":"winter_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"31043","name":"Boku dake ga Inai Machi","russian":"\u0413\u043e\u0440\u043e\u0434, \u0432 \u043a\u043e\u0442\u043e\u0440\u043e\u043c \u043c\u0435\u043d\u044f \u043d\u0435\u0442","licenseNameRu":null,"english":"Erased","japanese":"\u50d5\u3060\u3051\u304c\u3044\u306a\u3044\u8857","kind":"tv","score":8.31,"status":"released","season":"winter_2016","airedOn":{"year":2016},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"22199","name":"Akame ga Kill!","russian":"\u0423\u0431\u0438\u0439\u0446\u0430 \u0410\u043a\u0430\u043c\u044d!","licenseNameRu":null,"english":"Akame ga Kill!","japanese":"\u30a2\u30ab\u30e1\u304c\u65ac\u308b\uff01","kind":"tv","score":7.49,"status":"released","season":"summer_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"269","name":"Bleach","russian":"\u0411\u043b\u0438\u0447","licenseNameRu":"\u0411\u043b\u0438\u0447","english":"Bleach","japanese":"BLEACH - \u30d6\u30ea\u30fc\u30c1 -","kind":"tv","score":8.01,"status":"released","season":"fall_2004","airedOn":{"year":2004},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"24833","name":"Ansatsu Kyoushitsu","russian":"\u041a\u043b\u0430\u0441\u0441 \u0443\u0431\u0438\u0439\u0446","licenseNameRu":null,"english":"Assassination Classroom","japanese":"\u6697\u6bba\u6559\u5ba4","kind":"tv","score":8.06,"status":"released","season":"winter_2015","airedOn":{"year":2015},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"23755","name":"Nanatsu no Taizai","russian":"\u0421\u0435\u043c\u044c \u0441\u043c\u0435\u0440\u0442\u043d\u044b\u0445 \u0433\u0440\u0435\u0445\u043e\u0432","licenseNameRu":"\u0421\u0435\u043c\u044c \u0441\u043c\u0435\u0440\u0442\u043d\u044b\u0445 \u0433\u0440\u0435\u0445\u043e\u0432","english":"The Seven Deadly Sins","japanese":"\u4e03\u3064\u306e\u5927\u7f6a","kind":"tv","score":7.59,"status":"released","season":"fall_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"6547","name":"Angel Beats!","russian":"\u0410\u043d\u0433\u0435\u043b\u044c\u0441\u043a\u0438\u0435 \u0440\u0438\u0442\u043c\u044b!","licenseNameRu":"\u0410\u043d\u0433\u0435\u043b\u044c\u0441\u043a\u0438\u0435 \u0440\u0438\u0442\u043c\u044b!","english":"Angel Beats!","japanese":"Angel Beats!\uff08\u30a8\u30f3\u30b8\u30a7\u30eb\u30d3\u30fc\u30c4!\uff09","kind":"tv","score":8.05,"status":"released","season":"spring_2010","airedOn":{"year":2010},"snapshotPoster":"data:image/jpeg;base64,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"},{"id":"20583","name":"Haikyuu!!","russian":"\u0412\u043e\u043b\u0435\u0439\u0431\u043e\u043b!!","licenseNameRu":"\u0425\u0430\u0439\u043a\u044e!!","english":"Haikyu!!","japanese":"\u30cf\u30a4\u30ad\u30e5\u30fc!!","kind":"tv","score":8.43,"status":"released","season":"spring_2014","airedOn":{"year":2014},"snapshotPoster":"data:image/jpeg;base64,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"}];
  var shikimoriDirectFallback = false;
  function shikimoriUsesWorker() {
    return !shikimoriDirectFallback && Lampa.Storage.get('wf_shikimori_connection', 'worker') !== 'direct';
  }
  function shikimoriWorkerGet(path) {
    var xhr = new XMLHttpRequest();
    var result = $.Deferred();
    var request = result.promise({abort: function () { xhr.abort(); }});
    xhr.onload = function () {
      if (xhr.status < 200 || xhr.status >= 300) {
        result.reject(xhr, 'error');
        return;
      }
      var data;
      try { data = JSON.parse(xhr.responseText); }
      catch (error) { result.reject(xhr, 'parsererror'); return; }
      result.resolve(data);
    };
    xhr.onerror = function () { result.reject(xhr, 'error'); };
    xhr.ontimeout = function () { result.reject(xhr, 'timeout'); };
    xhr.onabort = function () { result.reject(xhr, 'abort'); };
    try {
      xhr.open('GET', SHIKIMORI_WORKER + path, true);
      xhr.timeout = path === '/health' ? 9000 : 15000;
      xhr.send();
    } catch (error) {
      result.reject(xhr, 'error');
    }
    return request;
  }
  function shikimoriAjax(options) {
    if (shikimoriUsesWorker()) return shikimoriWorkerGet('/v1' + options.url);
    options.url = 'https://shikimori.io/api' + options.url;
    if (!options.timeout) options.timeout = 15000;
    return $.ajax(options);
  }
  function shikimoriPoster(url) {
    if (!url) return '';
    if (!shikimoriUsesWorker()) return url;
    return SHIKIMORI_WORKER + '/v1/poster?url=' + encodeURIComponent(url);
  }
  var SHIKIMORI_ICON = '<svg fill="currentColor" viewBox="0 0 24 24" role="img" xmlns="http://www.w3.org/2000/svg" stroke=""><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><title>Shikimori icon</title><path d="M2.8025.0025C2.7779.03 2.8332.1223 2.9834.3c.0981.1134.1594.2328.233.4444.0551.1594.1198.3157.1443.3464.0368.049.0396.037.0427-.1102V.8181l.218.3004c.331.4568.5365.6992.6744.7973.0706.046.1136.0919.0952.098-.049.0153-.4785-.2208-.6778-.374-.1012-.0767-.196-.1411-.2114-.1411-.0153 0-.0644-.0461-.1073-.1013-.0399-.0552-.1348-.1408-.2053-.1898-.1717-.1196-.3527-.2913-.3957-.374C2.763.7721 2.668.7323 2.668.7814c0 .049.245.377.435.5793.5825.6224 1.1776.932 2.7688 1.4287.3373.1043.6347.2085.6623.233.0246.0215.0737.0398.1074.0398.0306 0 .0795.0152.104.0305.0399.0245.0367.031-.0093.031-.0368 0-.0521.018-.046.0548.0092.0552.1595.1045.4477.1444.1287.0184.1593.0124.1593-.0244 0-.049-.0889-.083-.2207-.083-.049 0-.0858-.0151-.0858-.0304 0-.0184.031-.025.0708-.0188.0368.0092.1652.0306.2817.052.276.046.353.0768.353.135 0 .0644.0826.092.1377.046.0307-.0276.046-.0274.046-.0028 0 .0183.0151.0337.0304.0337.0184 0 .031-.0214.031-.046 0-.0582-.0309-.0586.4842.0212.3066.046.42.077.374.0923-.098.0368-.0428.0858.0952.0858.0705 0 .1195.0153.1195.0337 0 .0276.0704.0306.2452.0183.1594-.0123.2516-.0093.2639.0122.0122.0184.0643.0275.1195.0183.0521-.0092.1961.0034.3126.0248.3066.0583 1.1313.1044 2.977.1688 2.983.1042 5.157.3277 5.9726.6159.3617.1287.9075.4048 1.0087.509.1594.1686.2082.3066.1898.5334-.0092.1135-.0092.2149 0 .2241.089.089.2855-.0859.2855-.2545 0-.0338.0639-.1165.1467-.187.331-.2913.3803-.454.3436-1.1194-.0246-.4476-.031-.4782-.2302-1.1343-.2606-.8585-.3215-.9903-.6342-1.3214-.3679-.3863-.7023-.6072-1.1592-.7635-.1103-.0368-.3434-.1224-.5212-.1899-.2483-.098-.4262-.141-.788-.1931-.512-.0736-1.6126-.1256-1.956-.0919-.1226.0123-.6132 0-1.1498-.0337-.61-.0337-.984-.046-1.0729-.0277-.0766.0154-.2085.0274-.2944.0305-.1257 0-.1837.0187-.291.0984-.1257.092-.2149.1194-.5644.1777-.5641.092-.929.1653-1.0823.2175-.1196.0429-.3157.0706-.6192.089-.8309.0521-1.3029.0952-1.4071.129-.0706.0214-.3406.0274-.7913.0182-.5488-.0123-.6895-.006-.7171.0277-.0276.0306-.0155.0398.0581.0398.1809 0 1.7968.1258 1.8121.141.0154.0154-.273.003-1.0977-.0491-.2423-.0154-.4567-.0186-.472-.0094-.0583.0368-.4939.0307-.9108-.0122-.515-.0521-1.0115-.138-1.4714-.2545-.2146-.0521-.4662-.0916-.644-.1008-.328-.0153-.6778-.129-1.1714-.3773-.325-.1625-.3614-.1684-.3614-.0366v.1008L3.244.5331c-.0552-.0644-.1224-.1689-.15-.2302-.0552-.1165-.2609-.328-.2915-.3004zm.4584 3.1887c-.5697.0269-1.0938.4707-1.47 1.2628-.2238.4752-.2635.6593-.2789 1.291-.0122.4966-.0063.598.0642 1.0119.1503.8615.19.9625.5058 1.2721.3342.3312 1.1654.785 1.6284.8892.1594.0338.3464.0768.4139.0952.2575.0644.61.0885 1.4868.1008.8431.0153.9136.0125 1.027-.0427.0797-.0398.2486-.0707.4908-.089.2023-.0184.4165-.0459.4748-.0643.0582-.0153.1841-.0309.276-.0309.0951 0 .1903-.0182.2087-.0366.0735-.0735.4228-.1503.757-.1687.187-.0092.3621-.0273.3928-.0427.1011-.0551.052-.0859-.1135-.0675-.095.0092-.187.003-.2207-.0154-.0491-.0307-.034-.0335.0825-.0366.0766 0 .2269-.0093.3342-.0216.1655-.0153.1842-.0248.1382-.0585-.1134-.0828-.0153-.1041.4936-.1041.4568 0 .5886-.0215.4537-.0736-.0275-.0092-.1413-.0216-.2517-.0216-.1134-.003-.1624-.0119-.1134-.015.0521-.006.1628-.0277.2517-.043.0859-.0185.6255-.0399 1.1958-.046.5702-.0061 1.0542-.0124 1.0757-.0155.0276 0 .0338-.0215.0216-.0614-.0123-.043-.0061-.061.0276-.061.0245 0 .083-.049.129-.1073.0919-.1195.1161-.1137.156.0427l.0277.1012.2207.0094c.1748.0061.2333-.003.2916-.046.0398-.0306.1224-.0645.1837-.0768l.1135-.0216-.0183.1782c-.0184.144-.0152.1716.0215.1593.0246-.0092.1222-.0338.2203-.0553l.1749-.0337-.0675-.089c-.043-.0491-.1226-.098-.1931-.1163l-.1224-.031.1838-.006a4.812 4.812 0 0 1 .3004 0c.0644.003.1135-.0089.1135-.0272 0-.0184-.0182-.034-.0366-.037-.0215-.0031-.089-.0064-.1472-.0095-.0582-.006-.1564-.0398-.2147-.0735-.0582-.0368-.1317-.067-.1593-.067-.0307 0-.0553-.0157-.0553-.031 0-.0215.092-.0305.2545-.0244.2483.0092.2514.0091.2606.0919.0123.095.0122.095.0797.0675a.0498.0498 0 0 0 .0305-.0581c-.0184-.049.037-.0893.083-.0586.0183.0092.0918.0215.1593.0276.1655.0092.9718.0737 1.1803.0952.1103.0122.1593.0307.1593.0614 0 .0521.037.0549.083.0089.0245-.0245.1442-.021.4354.0066.3557.0337.4017.0425.4017.0946 0 .0368.0213.0556.0704.0586.0368 0 .1656.0121.2821.0244.1196.0123.2329.0181.2513.009.0214-.0062.0891-.0979.1504-.2021.1196-.1993.2208-.3253.2607-.3253.0153 0 .018.0219.0089.0464-.0123.0245-.003.046.0154.046.0215 0 .0338.0244.0277.052-.0061.0367.0213.0582.0919.0735.1134.0246.1657.0582.089.0582-.0276 0-.0525.0183-.0525.0398 0 .0215.1812.0984.4448.1842.2821.095.4444.1623.4444.1899 0 .0306-.095.0092-.3586-.0797-.6254-.2146-.898-.2606-.898-.1533 0 .046.0488.0676.285.1228.1532.0368.3002.0642.3248.0642.0214 0 .0798.0338.1289.0736.049.043.294.144.5638.233.273.092.5153.19.5644.233.049.0398.1349.0952.1931.1166.1932.0828.4693.3309.6778.6099.3005.4047.2973.3895.1317.3895-.0766 0-.2946-.0214-.4847-.046-.19-.0245-.429-.0461-.53-.0492-.2147-.0061-1.9684.0278-2.6245.0493l-.4449.0154-.0703-.1504c-.0398-.0828-.1533-.2298-.2545-.331-.1747-.1717-.1837-.175-.2236-.1167-.0245.0337-.1168.1626-.2057.2822l-.1622.2236-.1992.0065c-.1104 0-.2242.0031-.2517 0-.0675-.006-.0703.0305-.009.144l.0427.0857-.3126.0216c-.8524.0582-2.661.282-3.268.4078-.135.0276-.4203.049-.6778.052-.46.0061-.5028.0184-.794.187-.0522.0276-.0922.0339-.129.0155-.0337-.0215-.0643-.0154-.0858.0122-.0337.0398-.144.058-.9534.1439-.1778.0184-.475.0584-.665.089-.3312.0552-.3499.0552-.5246 0-.184-.0582-.7572-.135-1.2478-.1687l-.276-.0216-.1622.1472c-.092.0797-.218.2177-.2855.3066-.092.1257-.141.166-.1992.166-.1257 0-1.2448.1743-2.0573.3215-.8768.1594-1.2077.1904-1.4652.1382-.2668-.0551-.2701-.0583-.2578-.3956.0122-.2851.0093-.2941-.0643-.3309-.1686-.0858-.331-.0371-.5517.1622-.052.046-.1133.0675-.1992.0675-.0705-.003-.1993.0306-.3004.0797l-.181.083.009.1593c.006.0858-.0032.1868-.0216.2175-.0245.0368-.0306.1994-.0183.4692.0123.328.003.4476-.0398.607l-.052.1964.1471.2086c.2943.4139.503.7294.503.763 0 .0185.0916.1169.208.218.506.4446.7207.5642 1.2174.6685.5273.1134.6131.1072.9412-.0675.1502-.0828.3251-.1965.3895-.2578.0797-.0736.3067-.1931.742-.3863.6776-.3004.7631-.3342.7631-.2943 0 .0122.043.426.0952.9135.1073 1.024.1411 2.0052.0951 2.7595-.0368.5917-.0644.6743-.4814 1.4591-.6469 1.2172-1.4224 2.3947-2.008 3.0477-.1043.1196-.2636.325-.3525.4599-.1686.2544-.4815.595-.871.9445-.1317.1195-.2177.2206-.2085.2451.0092.0245.1046.0734.2119.1102.1042.0398.2052.083.2236.0984.049.049.1101.0303.337-.0924l.2207-.1223.0891.0614c.1073.0705.3006.0763.4631.015.0644-.0245.1932-.052.2883-.0581.19-.0184.3126-.0703.5118-.2236.0736-.0552.1687-.1073.2147-.1195.089-.0184.8585-.7976 1.2694-1.2881.1287-.1502.4506-.4905.7204-.7542.3771-.374.5457-.5148.7603-.6436.3096-.184.5548-.4076.5854-.5395.0123-.046.052-.1413.0919-.2118.095-.1625.2024-.5792.1748-.6835-.0092-.0429-.0552-.147-.1012-.233-.0797-.141-.0855-.1901-.1008-.5826-.0276-.6898-.138-1.0515-.4875-1.5941-.2023-.3127-.2516-.4231-.3773-.8278-.2085-.696-.2697-1.3493-.1655-1.8613.049-.2545.0735-.2883.279-.4078.1072-.0644.2484-.1656.3159-.227l.1256-.1162.5948-.0675c.328-.0398.6958-.0889.8123-.1134.1196-.0245.3831-.0797.5855-.1195.2054-.043.497-.1164.6473-.1655.1502-.0521.3616-.1137.472-.1383.2146-.049.9472-.1192.9717-.0946.0092.0092.0185.4476.0155.975 0 .8277-.0092 1.0515-.0797 1.6616-.1196 1.0455-.1442 1.3732-.1749 2.526-.0276 1.1466-.0365 1.1986-.2236 1.3335-.1349.0981-.2728.0802-.6806-.1007-.2023-.089-.6286-.264-.9505-.3928-.3189-.1288-.7727-.3277-1.0027-.4411-.233-.1165-.4232-.2028-.4232-.1936 0 .0092.1165.1595.2606.3342.144.1748.2606.325.2606.3342 0 .0092-.0274.0188-.0642.0188-.0552 0-.0584.006-.0155.0642.0276.0398.0369.101.0277.1654-.0123.0828-.0032.1106.058.1505.04.0276.1046.1041.1445.1716.0368.0643.1012.147.141.1776.04.0307.098.1044.1318.1627.0306.0582.1348.1654.233.239.098.0736.193.1687.2113.2086.0184.046.1077.1133.2119.1655.2422.1226.5975.4353.6557.5732.0338.0859.1015.1534.2977.2822.1564.1042.4321.3433.7387.6469.558.5518.5887.5703 1.0425.5427.2943-.0214.4416-.0768.6164-.2362.0705-.0644.1563-.1316.187-.15.0306-.0184.1072-.1072.1655-.1992.0582-.095.147-.1932.193-.2208.1288-.0766.3587-.402.3587-.5062 0-.1533.0582-.251.2606-.441.1778-.1656.2149-.2213.3253-.4941.1717-.417.2326-.6864.2878-1.223.0674-.6622.0616-1.4623-.015-1.962-.1257-.8156-.604-3.0876-.7481-3.5414-.1196-.377-.233-.8676-.233-1.0087 0-.0337.064-.0369.3155-.0215.23.0153.4108.0094.6745-.0305.3127-.046.4202-.049.7514-.0183.2115.0184.3923.0396.3984.0488.0245.0214.4968 1.5575.5765 1.8702.1656.6408.1688.687.2025 2.2996.0153.8431.0304 1.8426.0366 2.2228.0061.6407.0124.7111.089.9932.0981.3587.2054.5919.4261.9108.089.1257.2238.3464.3005.4874.1533.2852.3527.521.6103.7172.3372.2606.6652.4724.8676.5644.2422.1103.4382.2849.6314.5577.0797.1104.1932.2609.2545.3375.0613.0767.1378.1932.1716.2607.0582.1226.0766.1348.4078.233.1532.0459.5762.0548.8123.015.1318-.0216.1812-.052.3928-.2574.285-.276.42-.469.42-.607 0-.2146.0303-.279.156-.3281.0798-.0307.1196-.0673.1196-.1041 0-.1932-.2023-.9723-.3066-1.1747-.0674-.1349-.9471-1.324-1.686-2.2836-.7849-1.0148-1.061-1.4567-1.2234-1.935-.0521-.1624-.2481-1.2754-.3708-2.143-.0889-.6224-.2608-1.2386-.5306-1.9223-.092-.233-.1564-.4228-.141-.4228.0735 0 1.6526.4415 1.7445.4875.0583.0307.2974.159.5274.2878.23.1318.4537.2363.4935.2363.046 0 .239.1073.466.2606l.3895.2606.2025-.0155c.2912-.0276.346-.0398.4687-.1256.1748-.1196.2792-.138.4172-.0736.2667.1257.4507.1472.2883.0338-.2422-.1687-.2667-.2516-.1257-.4632.1687-.2575.1867-.2757.3614-.3646.279-.141.2976-.1745.3895-.6774.043-.2452.1011-.4848.1257-.5338.0705-.1472.0553-.2419-.0642-.3553-.0614-.0583-.1627-.1904-.2302-.2916-.095-.1472-.1223-.2175-.1223-.3248 0-.1196-.0124-.144-.1013-.1992a1.3114 1.3114 0 0 0-.218-.1074c-.1318-.046-.3369-.2635-.3093-.3248a2.3155 2.3155 0 0 0 .0337-.083c.0246-.0613-.2239-.1962-.4692-.2545-.2452-.0582-.2421-.0583-.1992-.1073.0215-.0276.0212-.1227.0028-.3005-.092-.84-.4321-1.4285-.9993-1.7259-.1226-.0644-.2299-.1288-.239-.1471-.0583-.089-.7818-.365-1.1803-.4477-.1257-.0245-.3744-.0857-.5522-.1378-.1778-.049-.4504-.1016-.6098-.12-.4568-.043-1.073-.147-1.2754-.2114-.1012-.0307-.3403-.0858-.5335-.1195-.1931-.0368-.3587-.0766-.368-.0919-.0122-.0184-.0858-.0156-.187.0028-.1164.0215-.2912.0217-.5671-.0028-.2177-.0215-.7573-.034-1.1957-.031-.6745.0031-.8585-.0057-1.2019-.0609-.2207-.0368-.518-.0646-.659-.0646-.3373-.0031-1.331-.1042-1.1531-.1196.0276 0 .1195-.0181.2053-.0365.141-.0307.1504-.0372.1228-.0985-.0306-.0644-.0458-.0673-.478-.0642-.368 0-.4539.0094-.4815.0492-.0306.0399-.0615.0428-.1964.0183-.144-.0306-.1533-.0368-.1073-.0736.049-.0368.0492-.046.0094-.0736-.0246-.0153-.0676-.031-.0952-.031-.0399 0-1.9562-.19-2.7533-.2727-.1564-.0184-.2941-.0365-.3033-.0488-.0092-.0092.0061-.0154.0337-.0154.0307 0 .052-.0124.052-.0277 0-.046-.156-.058-.3707-.0244-.1502.0215-.2303.0213-.2794-.0032-.0582-.0246-.0395-.0273.0924-.015.2912.0306.1683-.0401-.1383-.077-.1656-.0214-.3372-.043-.3801-.0491a.486.486 0 0 1-.1379-.046c-.0306-.0184-.3679-.0763-.748-.1284-.3802-.0521-.8065-.1291-.9506-.172-.4967-.141-.9532-.371-1.2169-.607l-.1382-.1224.0492-.1167c.1011-.2422.2299-.3832.4598-.4936.3158-.1533.46-.178 1.0762-.1964.561-.0122.693-.0365.6286-.1101-.0307-.043-.472-.1106-.6928-.1106-.138 0-.4815-.0674-.7973-.1594a1.2257 1.2257 0 0 0-.4003-.0488zm8.8497 2.9503a.3051.3051 0 0 0-.0675.0051c-.181.0307-.285.0734-.3769.15l-.0919.0736.1472.0033c.1564 0 .239-.0306.3525-.1317.0713-.0644.0838-.0963.0366-.1003zm5.7762.951c.0383-.0023.0814.0089.1626.0319.092.0276.193.0401.2236.031.0307-.0093.0674-.0033.0797.0182.0153.0276-.0305.0308-.1838.0155-.1349-.0154-.2025-.0126-.2025.0089 0 .0184.0368.04.0858.0492.2238.049.2607.0737.0675.0553-.1103-.0123-.276-.0213-.368-.0244-.1594 0-.1684.003-.1776.0797-.0092.0705-.0307.0856-.181.1163-.2053.0398-.1775.0428-.3308-.0277-.138-.0674-.4418-.141-.819-.1992-.141-.0215-.2112-.0396-.1621-.0427.0521 0 .3342.0307.6286.0736.5457.0767.6988.0919.6651.0582-.0092-.0092-.2483-.0644-.5334-.1196l-.5151-.1012.3004-.0033c.2637-.003.3098.0064.3895.0647.0675.049.1011.0583.1256.0337.0215-.0214.1133-.028.2574-.0187.1931.0153.2452.0095.3525-.0488.0628-.0322.0966-.0483.135-.0506zm-4.3466.5128c.0152-.0005.0284.0022.036.0099.0124.0092.0002.0306-.0243.0459-.0582.0368-.0828.037-.1073.0033-.0138-.0253.0499-.0575.0956-.059zm4.9869.09c.0057-.002.0158.0105.0342.0366.0214.0276.0673.052.098.052.049 0 .0524.006.0126.0305-.0245.0153-.0522.0276-.0614.0276-.0613-.0061-.0919-.0428-.0919-.098.0015-.0306.0027-.0468.0085-.0487zm-3.9515.1805c-.0613 0-.104.052-.104.1256 0 .0153.0702.0276.156.0276.1472 0 .1536-.003.1168-.052-.0613-.0797-.0983-.1012-.1688-.1012zm6.1901 1.8304c.0215-.0092.0738.012.1167.0426.0675.0521.0674.0584.0122.0553-.0858 0-.184-.0765-.1289-.0983"></path></g></svg>';
  function shikimoriSettings() {
    if (!Lampa.SettingsApi) return;
    Lampa.SettingsApi.addComponent({component: 'wf_shikimori', name: 'Shikimori', icon: SHIKIMORI_ICON.replace('fill=\"currentColor\"', 'fill=\"#fff\"')});
    Lampa.SettingsApi.addParam({component: 'wf_shikimori',
      param: {name: 'wf_shikimori_connection', type: 'select', values: {worker: 'Через Cloudflare', direct: 'Напрямую'}, default: 'worker'},
      onChange: function () { shikimoriDirectFallback = false; },
      field: {name: 'Подключение к Shikimori', description: 'Каталог, оценки, студии и постеры. После смены откройте каталог или карточку заново.'}
    });
  }

  var SHIKIMORI_MAPPING_CACHE_KEY = 'shikimori_tmdb_mapping_cache_v1';
  var SHIKIMORI_FULL_CACHE_KEY = 'shikimori_full_data_cache_v1';
  var SHIKIMORI_STUDIOS_CACHE_KEY = 'shikimori_series_studios_v1';
  var SHIKIMORI_CACHE_TTL = 30 * 24 * 60 * 60 * 1000;
  var SHIKIMORI_CACHE_LIMIT = 300;
  var shikimoriRuntimeFullCache = {};
  function readPersistentCache(key) {
    try {
      var raw = Lampa.Storage.get(key, '{}');
      var value = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch (error) {
      return {};
    }
  }
  function writePersistentCache(key, value) {
    try {
      Lampa.Storage.set(key, JSON.stringify(value));
    } catch (error) {
      console.error('Shikimori', 'Ошибка сохранения кэша:', error);
    }
  }
  function prunePersistentCache(value) {
    var now = Date.now();
    var keys = Object.keys(value).filter(function (key) {
      return value[key] && value[key].savedAt && now - value[key].savedAt <= SHIKIMORI_CACHE_TTL;
    });
    keys.sort(function (a, b) {
      return value[b].savedAt - value[a].savedAt;
    });
    var result = {};
    keys.slice(0, SHIKIMORI_CACHE_LIMIT).forEach(function (key) {
      result[key] = value[key];
    });
    return result;
  }
  function getPersistentEntry(storageKey, entryKey) {
    var cache = readPersistentCache(storageKey);
    var entry = cache[entryKey];
    if (!entry || !entry.savedAt || Date.now() - entry.savedAt > SHIKIMORI_CACHE_TTL) {
      if (entry) {
        delete cache[entryKey];
        writePersistentCache(storageKey, cache);
      }
      return null;
    }
    return entry;
  }
  function setPersistentEntry(storageKey, entryKey, entry) {
    var cache = readPersistentCache(storageKey);
    cache[entryKey] = entry;
    cache[entryKey].savedAt = Date.now();
    writePersistentCache(storageKey, prunePersistentCache(cache));
  }
  function removePersistentEntry(storageKey, entryKey) {
    var cache = readPersistentCache(storageKey);
    if (cache[entryKey]) {
      delete cache[entryKey];
      writePersistentCache(storageKey, cache);
    }
  }
  function clearShikimoriCaches() {
    writePersistentCache(SHIKIMORI_MAPPING_CACHE_KEY, {});
    writePersistentCache(SHIKIMORI_FULL_CACHE_KEY, {});
    writePersistentCache(SHIKIMORI_STUDIOS_CACHE_KEY, {});
    Object.keys(shikimoriRuntimeFullCache).forEach(function (key) {
      delete shikimoriRuntimeFullCache[key];
    });
  }
  function formatShikimoriScore(value) {
    var score = Number(value);
    if (!isFinite(score) || score <= 0) return '';
    return (Math.floor(score * 10 + 0.5) / 10).toFixed(1);
  }
  function setShikimoriLoadingStage(text) {
    var body = $('body');
    body.removeClass('shikimori-stage-search shikimori-stage-check shikimori-stage-retry shikimori-stage-open');
    if (text === 'Ищем карточку в TMDB…') body.addClass('shikimori-stage-search');else if (text === 'Проверяем найденную карточку…') body.addClass('shikimori-stage-check');else if (text === 'Повторяем поиск…') body.addClass('shikimori-stage-retry');else body.addClass('shikimori-stage-open');
  }
  function clearShikimoriLoadingStage() {
    $('body').removeClass('shikimori-opening shikimori-stage-search shikimori-stage-check shikimori-stage-retry shikimori-stage-open');
  }

  function main(params, oncomplite, onerror) {
    var request;
    var finished = false;
    var timer;
    var hasSnapshot = (params.page || 1) === 1 && (!params.sort || params.sort === 'popularity') &&
      !params.kind && !params.status && !params.genre && !params.seasons;
    function complete(items) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      oncomplite(items);
    }
    function showSnapshot() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (request) request.abort();
      oncomplite(SHIKIMORI_SNAPSHOT, SHIKIMORI_SNAPSHOT_DATE);
    }
    function fail(error, directError) {
      if (finished) return;
      if (hasSnapshot) { showSnapshot(); return; }
      finished = true;
      onerror(error, directError);
    }
    // Lampa calls create after the document is ready.
    function loadCatalog() {
      // Начинаем формировать запрос с базовыми параметрами
      var query = "\n            query Animes {\n                animes(limit: 12, order: ".concat(params.sort || 'popularity', ", page: ").concat(params.page, "\n        ");

      // Добавляем фильтры, если они присутствуют в params
      if (params.kind) {
        query += ", kind: \"".concat(params.kind, "\"");
      }
      if (params.status) {
        query += ", status: \"".concat(params.status, "\"");
      }
      if (params.genre) {
        query += ", genre: \"".concat(params.genre, "\"");
      }
      if (params.seasons) {
        query += ", season: \"".concat(params.seasons, "\"");
      }

      // Закрываем параметры и продолжаем запрос
      query += ") {\n                    id\n                    name\n                    russian\n                    licenseNameRu\n                    english\n                    japanese\n                    kind\n                    score\n                    status\n                    season\n                    airedOn { year }\n                    poster {\n                        originalUrl\n                    }\n                }\n            }\n        ";
      var viaWorker = shikimoriUsesWorker();
      var catalogParams = {page: params.page || 1, limit: 12, order: params.sort || 'popularity'};
      if (params.kind) catalogParams.kind = params.kind;
      if (params.status) catalogParams.status = params.status;
      if (params.genre) catalogParams.genre = params.genre;
      if (params.seasons) catalogParams.season = params.seasons;
      function catalog(response) {
        return response && response.data && response.data.animes;
      }
      function reason(xhr, status) {
        if (status === 'timeout') return 'timeout';
        if (status === 'parsererror') return 'invalid';
        return xhr.status || 'network';
      }
      function direct(previousError) {
        request = $.ajax({
          url: 'https://shikimori.io/api/graphql',
          method: 'POST',
          timeout: previousError ? 10000 : 15000,
          contentType: 'application/json',
          dataType: 'json',
          data: JSON.stringify({query: query}),
          success: function (response) {
            if (finished) return;
            var items = catalog(response);
            if (!Array.isArray(items)) { fail(previousError || 'invalid', previousError ? 'invalid' : null); return; }
            if (previousError) shikimoriDirectFallback = true;
            complete(items);
          },
          error: function (xhr, status) {
            if (status !== 'abort') fail(previousError || reason(xhr, status), previousError ? reason(xhr, status) : null);
          }
        });
      }
      if (!viaWorker) {
        direct();
        return;
      }
      var queryString = Object.keys(catalogParams).map(function (key) {
        return encodeURIComponent(key) + '=' + encodeURIComponent(catalogParams[key]);
      }).join('&');
      request = shikimoriWorkerGet('/v1/catalog?' + queryString);
      request.done(function (response) {
          if (finished) return;
          var items = catalog(response);
          if (Array.isArray(items)) complete(items);
          else direct('invalid');
        }).fail(function (xhr, status) {
          if (finished || status === 'abort') return;
          var failure = reason(xhr, status);
          if (failure === 'timeout' || failure === 'network' || failure === 'invalid' || xhr.status >= 500) direct(failure);
          else fail(failure);
        });
    }
    if (hasSnapshot) timer = setTimeout(showSnapshot, 10000);
    loadCatalog();
    return {abort: function () {
      finished = true;
      clearTimeout(timer);
      if (request) request.abort();
    }};
  }
  function search(animeData, onfinish, onstage) {
    var finished = false;
    var cancelled = false;
    var attempt = 0;
    var retryTimer = null;
    var requests = [];
    var tmdbAnswered = false;
    function stage(text) {
      if (!cancelled && typeof onstage === 'function') onstage(text);
    }
    function finish(keepLoading) {
      if (finished || cancelled) return;
      finished = true;
      if (typeof onfinish === 'function') onfinish(Boolean(keepLoading));
    }
    function track(request) {
      requests.push(request);
      return request;
    }
    function cleanName(name) {
      if (!name) return '';
      var regex = /\b(Season|Part)\s*\d*\.?\d*\b/gi;
      var cleanedName = name.replace(regex, '').trim();
      cleanedName = cleanedName.replace(/\s{2,}/g, ' ');
      return cleanedName;
    }
    function tmdbType(kind) {
      return kind === 'movie' ? 'movie' : 'tv';
    }
    function decorateCard(card) {
      if (!card) return card;
      card.shikimori_id = animeData.id;
      card.shikimori_score = formatShikimoriScore(animeData.score);
      return card;
    }
    function saveMapping(card, method) {
      if (!card || !card.id || !animeData.id) return;
      setPersistentEntry(SHIKIMORI_MAPPING_CACHE_KEY, String(animeData.id), {
        tmdbId: card.id,
        method: method
      });
    }
    function openCard(card, method) {
      if (cancelled || finished || !card || !card.id) return;
      method = method || card.media_type || (card.number_of_episodes ? 'tv' : 'movie');
      card.media_type = method;
      card.source = 'tmdb';
      decorateCard(card);
      saveMapping(card, method);
      stage('Открываем карточку…');
      finish(true);
      Lampa.Activity.push({
        url: '',
        component: 'full',
        source: 'tmdb',
        id: card.id,
        method: method,
        shikimori_id: animeData.id,
        shikimori_score: formatShikimoriScore(animeData.score),
        card: card
      });
    }
    // Используем тот же адрес API и транспорт, что и штатные карточки Lampa.
    function requestTmdb(path, callback, onerror) {
      var apiKey = Lampa.TMDB && typeof Lampa.TMDB.key === 'function' ? Lampa.TMDB.key() : '4ef0d7355d9ffb5151e987764708ce96';
      var request = path + (path.indexOf('?') === -1 ? '?' : '&') + 'api_key=' + encodeURIComponent(apiKey) + '&language=' + encodeURIComponent(Lampa.Storage.field('language') || 'ru');
      var url = Lampa.TMDB && typeof Lampa.TMDB.api === 'function' ? Lampa.TMDB.api(request) : 'https://api.themoviedb.org/3/' + request;
      var network = new Lampa.Reguest();
      network.timeout(10000);
      track({ abort: function () { network.clear(); } });
      network.silent(url, function (response) {
        if (cancelled || finished) return;
        if (!response || response.success === false || response.status_code) return onerror();
        tmdbAnswered = true;
        callback(response);
      }, function () {
        if (!cancelled && !finished) onerror();
      });
    }
    function searchTmdb(query, callback, onerror) {
      requestTmdb('search/multi?include_adult=true&query=' + encodeURIComponent(cleanName(query)), callback, onerror);
    }
    function getTmdb(id, type, callback, tryAlternate, onerror) {
      stage('Проверяем найденную карточку…');
      requestTmdb(type + '/' + id, function (response) {
        callback(response, type);
      }, function () {
        if (tryAlternate) {
          getTmdb(id, type === 'movie' ? 'tv' : 'movie', callback, false, onerror);
        } else {
          onerror();
        }
      });
    }
    function filterTmdbResults(response) {
      var expectedType = tmdbType(animeData.kind);
      var results = response && Array.isArray(response.results) ? response.results : [];
      results = results.filter(function (item) {
        return item.media_type === 'movie' || item.media_type === 'tv';
      });
      var sameType = results.filter(function (item) {
        return item.media_type === expectedType;
      });
      return sameType.length ? sameType : results;
    }
    function fallbackSearch() {
      var queries = [animeData.english, animeData.name, animeData.japanese, animeData.russian].filter(function (value, index, list) {
        return value && list.indexOf(value) === index;
      });
      function next(index) {
        if (cancelled || finished) return;
        if (index >= queries.length) return failAttempt();
        searchTmdb(queries[index], function (response) {
          var results = filterTmdbResults(response);
          if (results.length) {
            processResults({
              total_results: results.length,
              results: results
            });
          } else {
            next(index + 1);
          }
        }, function () {
          next(index + 1);
        });
      }
      next(0);
    }
    function showNotFound() {
      finish();
      Lampa.Noty.show(tmdbAnswered ? 'Не удалось найти подходящую карточку этого аниме в TMDB. Попробуйте открыть карточку ещё раз.' : 'Не удалось подключиться к TMDB. Проверьте, открываются ли обычные карточки Lampa, и настройки подключения к TMDB.');
    }
    function failAttempt() {
      if (cancelled || finished) return;
      if (attempt < 2) {
        stage('Повторяем поиск…');
        retryTimer = setTimeout(runAttempt, 700);
      } else {
        showNotFound();
      }
    }
    function processResults(response, knownType) {
      var menu = [];
      if (cancelled || finished) return;
      if (!response) return failAttempt();
      if (response.total_results !== undefined) {
        if (response.total_results === 0) {
          failAttempt();
        } else if (response.total_results === 1) {
          openCard(response.results[0], response.results[0].media_type);
        } else if (response.total_results > 1) {
          response.results.forEach(function (animeItem) {
            var releaseDate = animeItem.first_air_date || animeItem.release_date || '';
            var releaseYear = releaseDate ? ' (' + releaseDate.slice(0, 4) + ')' : '';
            var mediaLabel = animeItem.media_type === 'tv' ? 'СЕРИАЛ' : 'ФИЛЬМ';
            menu.push({
              title: "[".concat(mediaLabel, "] ").concat(animeItem.name ? animeItem.name : animeItem.title).concat(releaseYear),
              card: animeItem
            });
          });
          finish();
          Lampa.Select.show({
            title: 'Результаты поиска',
            items: menu,
            onBack: function onBack() {
              Lampa.Controller.toggle("content");
            },
            onSelect: function onSelect(a) {
              a.card.source = 'tmdb';
              decorateCard(a.card);
              saveMapping(a.card, a.card.media_type);
              Lampa.Activity.push({
                url: '',
                component: 'full',
                source: 'tmdb',
                id: a.card.id,
                method: a.card.media_type,
                shikimori_id: animeData.id,
                shikimori_score: formatShikimoriScore(animeData.score),
                card: a.card
              });
            }
          });
        } else {
          failAttempt();
        }
      } else if (response.id) {
        openCard(response, knownType || (response.number_of_episodes ? 'tv' : 'movie'));
      } else {
        failAttempt();
      }
    }
    function runAttempt() {
      if (cancelled || finished) return;
      attempt++;
      if (attempt === 1) stage('Ищем карточку в TMDB…');
      var cachedMapping = getPersistentEntry(SHIKIMORI_MAPPING_CACHE_KEY, String(animeData.id));
      if (cachedMapping && cachedMapping.tmdbId && cachedMapping.method) {
        getTmdb(cachedMapping.tmdbId, cachedMapping.method, processResults, true, function () {
          removePersistentEntry(SHIKIMORI_MAPPING_CACHE_KEY, String(animeData.id));
          fallbackSearch();
        });
        return;
      }
      track($.ajax({
        url: "https://arm.haglund.dev/api/v2/ids?source=myanimelist&id=".concat(animeData.id),
        method: 'GET',
        timeout: 5000
      }).done(function (response) {
        if (cancelled) return;
        if (response && response.themoviedb) {
          getTmdb(response.themoviedb, tmdbType(animeData.kind), processResults, true, fallbackSearch);
        } else {
          fallbackSearch();
        }
      }).fail(function () {
        if (!cancelled) fallbackSearch();
      }));
    }
    runAttempt();
    return {
      cancel: function cancel() {
        if (cancelled || finished) return;
        cancelled = true;
        if (retryTimer) clearTimeout(retryTimer);
        requests.forEach(function (request) {
          if (request && typeof request.abort === 'function') request.abort();
        });
        if (typeof onfinish === 'function') onfinish(false, true);
      }
    };
  }
  var API = {
    main: main,
    search: search
  };

  function Card(data, userLang) {
    function translateKind(kind) {
      var kinds = {
        tv: 'ТВ-сериал',
        movie: 'Фильм',
        ova: 'OVA',
        ona: 'ONA',
        special: 'Спецвыпуск',
        tv_special: 'ТВ-спецвыпуск',
        music: 'Музыкальное видео',
        pv: 'Проморолик',
        cm: 'Рекламный ролик'
      };
      return kinds[kind] || kind || '';
    }
    function translateStatus(status) {
      var statuses = {
        anons: 'Анонс',
        ongoing: 'Выходит',
        released: 'Завершено'
      };
      return statuses[status] || status || '';
    }
    function translateSeason(season, year) {
      var validYear = /^\d{4}$/.test(String(year || '')) ? String(year) : '';
      var parts = String(season || '').trim().split('_');
      var names = {
        winter: 'Зима',
        spring: 'Весна',
        summer: 'Лето',
        fall: 'Осень'
      };
      var seasonYear = /^\d{4}$/.test(parts[1] || '') ? parts[1] : validYear;
      if (names[parts[0]] && seasonYear) return names[parts[0]] + ' ' + seasonYear;
      if (seasonYear) return seasonYear;
      if (/^\d{4}$/.test(parts[0])) return parts[0];
      return 'Дата неизвестна';
    }
    var item = Lampa.Template.get("LMEShikimori-Card", {
      img: data.snapshotPoster || shikimoriPoster(data.poster && data.poster.originalUrl),
      type: translateKind(data.kind),
      status: translateStatus(data.status),
      status_class: data.status || 'unknown',
      rate: formatShikimoriScore(data.score) || '—',
      title: userLang === 'ru' ? data.russian || data.name || data.japanese : data.name || data.japanese,
      season: translateSeason(data.season, data.airedOn && data.airedOn.year)
    });
    this.render = function () {
      return item;
    };
    this.destroy = function () {
      item.remove();
    };
  }

  function Component$1(object) {
    var component = this;
    var userLang = Lampa.Storage.field('language');
    var network = new Lampa.Reguest();
    var scroll = new Lampa.Scroll({
      mask: true,
      over: true,
      step: 250
    });
    var items = [];
    var html = $("<div class='LMEShikimori-module'></div>");
    var head = $("<div class='LMEShikimori-head torrent-filter'><div class='LMEShikimori__home simple-button simple-button--filter selector'>Главная</div><div class='LMEShikimori__sections simple-button simple-button--filter selector'>Разделы</div><div class='LMEShikimori__search simple-button simple-button--filter selector'>Фильтры</div><div class='LMEShikimori-filter-summary'></div></div>");
    var body = $('<div class="LMEShikimori-catalog--list category-full cols--6"></div>');
    if (Lampa.Platform && typeof Lampa.Platform.screen === 'function' && Lampa.Platform.screen('tv')) body.addClass('LMEShikimori-catalog--tv');
    var active, last;
    var opening = false;
    var currentSearch = null;
    var headerReady = false;
    var openFilters = function openFilters() {};

    // При возврате к кнопкам учитываем высоту всего блока, включая фильтры.
    head.find('.selector').on('hover:focus', function () {
      scroll.update(head, true);
    });

    function defaultCatalogParams() {
      return {
        url: '',
        title: 'Shikimori by WaterFAQ',
        component: 'LMEShikimori',
        page: 1,
        sort: 'popularity'
      };
    }
    function openCatalog(params) {
      Lampa.Activity.push(_objectSpread2(_objectSpread2({}, defaultCatalogParams()), params || {}));
    }
    function hasActiveFilters() {
      return Boolean(object.kind || object.status || object.genre || object.seasons || object.sort && object.sort !== 'popularity');
    }
    function stopOpening() {
      if (currentSearch && typeof currentSearch.cancel === 'function') currentSearch.cancel();
      currentSearch = null;
      opening = false;
      if (component.activity) component.activity.loader(false);
      clearShikimoriLoadingStage();
    }

    function focusedCard() {
      return body.find('.LMEShikimori.card.focus').first();
    }
    function cardsInSameRow(card) {
      if (!card || !card.length) return $();
      var cardTop = card[0].getBoundingClientRect().top;
      var tolerance = Math.max(4, card[0].getBoundingClientRect().height * 0.2);
      return body.find('.LMEShikimori.card').filter(function () {
        return Math.abs(this.getBoundingClientRect().top - cardTop) <= tolerance;
      });
    }
    function isFirstRow(card) {
      if (!card || !card.length) return false;
      var first = body.find('.LMEShikimori.card').first();
      if (!first.length) return false;
      var currentTop = card[0].getBoundingClientRect().top;
      var firstTop = first[0].getBoundingClientRect().top;
      var tolerance = Math.max(4, card[0].getBoundingClientRect().height * 0.2);
      return Math.abs(currentTop - firstTop) <= tolerance;
    }
    function isRightmostInRow(card) {
      var row = cardsInSameRow(card);
      if (!row.length) return false;
      var currentRight = card[0].getBoundingClientRect().right;
      var maxRight = currentRight;
      row.each(function () {
        maxRight = Math.max(maxRight, this.getBoundingClientRect().right);
      });
      return Math.abs(currentRight - maxRight) <= 4;
    }

    var catalogRequest;
    var healthRequest;
    var loadingPage = false;
    var catalogEnded = false;
    function loadPage(page) {
      if (loadingPage || catalogEnded) return;
      loadingPage = true;
      catalogRequest = API.main(_objectSpread2(_objectSpread2({}, object), {}, {page: page}), function (result, snapshotDate) {
        loadingPage = false;
        if (page > 1 && !result.length) {
          catalogEnded = true;
          return;
        }
        object.page = page;
        if (snapshotDate) {
          catalogEnded = true;
          $('<div class="LMEShikimori-filter-summary"></div>').text(
            'Сохраненная подборка «Популярное» от ' + snapshotDate + '.'
          ).css('display', 'block').appendTo(head);
        }
        component.build(result);
      }, function (reason, directError) {
        loadingPage = false;
        var viaWorker = shikimoriUsesWorker();
        var source = viaWorker ? 'Cloudflare Worker' : 'Shikimori напрямую';
        var detail = reason === 'timeout' ? 'тайм-аут запроса каталога (15 с)' :
          reason === 'network' ? 'нет соединения' :
          reason === 'invalid' ? 'неожиданный ответ каталога' : 'HTTP ' + reason;
        var message = source + ' · ' + detail;
        if (directError) {
          var directDetail = directError === 'timeout' ? 'тайм-аут (10 с)' :
            directError === 'network' ? 'нет соединения' :
            directError === 'invalid' ? 'неожиданный ответ каталога' : 'HTTP ' + directError;
          message += '. Прямой запрос: ' + directDetail;
        }
        if (page === 1) {
          var description = component.empty(message);
          if (viaWorker && (reason === 'timeout' || reason === 'network')) {
            healthRequest = shikimoriWorkerGet('/health')
              .done(function (data) {
                description.text(message + (data && data.service === 'waterfaq-shikimori' ?
                  '. Worker доступен, сбой на запросе каталога.' : '. Проверка Worker вернула неожиданный ответ.'));
              }).fail(function (xhr, status) {
                if (status === 'abort') return;
                var health = xhr.status ? 'HTTP ' + xhr.status : status === 'timeout' ? 'тайм-аут (9 с)' : 'нет соединения';
                description.text(message + '. Проверка доступа к Worker: ' + health + '.');
              });
          }
        } else if (Lampa.Noty) Lampa.Noty.show(message);
      });
    }

    this.create = function () {
      loadPage(object.page || 1);
    };

    //Build
    this.build = function (result) {
      var _this = this;
      if ((!result || !result.length) && object.page === 1) {
        this.empty(true);
        return;
      }
      //Scroll
      scroll.minus();
      scroll.onWheel = function (step) {
        if (!Lampa.Controller.own(_this)) _this.start();
        if (step > 0) Navigator.move('down');else Navigator.move('up');
      };
      scroll.onEnd = function () {
        loadPage(object.page + 1);
      };
      this.headeraction();
      //Put Data
      this.body(result);

      //Put blank
      scroll.append(head);
      scroll.append(body);

      //Put all in page
      html.append(scroll.render(true));
      this.activity.loader(false);
      this.activity.toggle();
    };
    this.headeraction = function () {
      if (headerReady) return;
      headerReady = true;
      var settings = {
        "url": "/genres",
        "method": "GET",
        "timeout": 7000
      };
      var filters = {
        kind: {
          title: 'Жанр',
          items: []
        }
      };
      shikimoriAjax(settings).done(function (response) {
        var filteredResponse = response.filter(function (item) {
          return item.entry_type === "Anime";
        });
        var modifiedResponse = filteredResponse.map(function (item) {
          return _objectSpread2(_objectSpread2({}, item), {}, {
            title: item.russian || item.name,
            name: undefined // Удаляем старый ключ name
          });
        });
        filters.kind.items = modifiedResponse;
        selectInitial(filters.kind.items, object.genre, 'id');
        updateFilterSummary();
      });
      filters.AnimeKindEnum = {
        title: 'Тип',
        items: [{
          title: "ТВ-сериал",
          code: "tv"
        }, {
          title: "Фильм",
          code: "movie"
        }, {
          title: "OVA",
          code: "ova"
        }, {
          title: "ONA",
          code: "ona"
        }, {
          title: "Спецвыпуск",
          code: "special"
        }, {
          title: "ТВ-спецвыпуск",
          code: "tv_special"
        }, {
          title: "Музыкальное видео",
          code: "music"
        }, {
          title: "Проморолик",
          code: "pv"
        }, {
          title: "Рекламный ролик",
          code: "cm"
        }]
      };
      filters.status = {
        title: 'Статус',
        items: [{
          title: "Анонс",
          code: "anons"
        }, {
          title: "Выходит",
          code: "ongoing"
        }, {
          title: "Завершено",
          code: "released"
        }]
      };
      filters.sort = {
        title: 'Сортировка',
        items: [{
          title: "По ID",
          code: "id"
        }, {
          title: "По ID, сначала новые",
          code: "id_desc"
        }, {
          title: "По рейтингу",
          code: "ranked"
        }, {
          title: "По типу",
          code: "kind"
        }, {
          title: "По популярности",
          code: "popularity"
        }, {
          title: "По алфавиту",
          code: "name"
        }, {
          title: "По дате выхода",
          code: "aired_on"
        }, {
          title: "По количеству серий",
          code: "episodes"
        }, {
          title: "По статусу",
          code: "status"
        }, {
          title: "В случайном порядке",
          code: "random"
        }, {
          title: "Случайно среди рейтинговых",
          code: "ranked_random"
        }, {
          title: "По рейтингу Shikimori",
          code: "ranked_shiki"
        }, {
          title: "По дате добавления",
          code: "created_at"
        }, {
          title: "По дате добавления, сначала новые",
          code: "created_at_desc"
        }]
      };
      /** Season Range **/
      function getSeasonForDate(date) {
        var month = date.getMonth();
        var year = date.getFullYear();
        var seasons = ['winter', 'spring', 'summer', 'fall'];
        return "".concat(seasons[Math.floor(month / 3)], "_").concat(year);
      }
      function generateDynamicSeasons() {
        var now = new Date();
        var seasons = new Set([getSeasonForDate(now)]);

        // Добавляем следующие три сезона.
        for (var i = 1; i <= 3; i++) {
          var nextDate = new Date(now);
          nextDate.setMonth(now.getMonth() + 3 * i);
          seasons.add(getSeasonForDate(nextDate));
        }
        return Array.from(seasons);
      }
      function generateYearRanges() {
        var currentYear = new Date().getFullYear();
        var ranges = [];

        // Генерируем диапазоны по 10 лет.
        for (var startYear = currentYear; startYear >= 2000; startYear -= 10) {
          var endYear = Math.max(startYear - 9, 2000);
          ranges.push("".concat(endYear, "_").concat(startYear));
        }

        // Добавляем статические диапазоны для более ранних лет.
        ranges.push("199x", "198x", "ancient");
        return ranges;
      }
      function generateSeasonJSON() {
        var dynamicSeasons = generateDynamicSeasons();
        var yearRanges = generateYearRanges();
        var allSeasons = _toConsumableArray(new Set([].concat(_toConsumableArray(dynamicSeasons), _toConsumableArray(yearRanges))));
        return allSeasons.map(function (season) {
          var names = {
            winter: 'Зима',
            spring: 'Весна',
            summer: 'Лето',
            fall: 'Осень'
          };
          var title;
          if (season === '199x') title = '1990-е';else if (season === '198x') title = '1980-е';else if (season === 'ancient') title = 'Ранее 1980 года';else {
            var parts = season.split('_');
            title = names[parts[0]] ? names[parts[0]] + ' ' + parts[1] : parts.join('–');
          }
          return {
            "code": season,
            "title": title
          };
        });
      }

      // Пример использования
      //console.log(generateSeasonJSON());
      filters.seasons = {
        title: 'Сезон',
        items: generateSeasonJSON()
      };
      var serverElement = head.find('.LMEShikimori__search');
      var sectionsElement = head.find('.LMEShikimori__sections');
      var summaryElement = head.find('.LMEShikimori-filter-summary');
      function selectInitial(items, value, field) {
        if (value === undefined || value === null || value === '') return;
        field = field || 'code';
        items.forEach(function (item) {
          item.selected = String(item[field]) === String(value);
        });
      }
      function itemTitle(items, value, field) {
        field = field || 'code';
        for (var i = 0; i < items.length; i++) {
          if (String(items[i][field]) === String(value)) return items[i].title;
        }
        return '';
      }
      function updateFilterSummary() {
        var values = [];
        var kindTitle = itemTitle(filters.AnimeKindEnum.items, object.kind);
        var statusTitle = itemTitle(filters.status.items, object.status);
        var genreTitle = itemTitle(filters.kind.items || [], object.genre, 'id');
        var seasonTitle = itemTitle(filters.seasons.items, object.seasons);
        var sortTitle = object.sort && object.sort !== 'popularity' ? itemTitle(filters.sort.items, object.sort) : '';
        if (kindTitle) values.push(kindTitle);
        if (statusTitle) values.push(statusTitle);
        if (genreTitle) values.push(genreTitle);
        if (seasonTitle) values.push(seasonTitle);
        if (sortTitle) values.push(sortTitle);
        if (values.length) {
          summaryElement.text('Фильтры: ' + values.join(' · ')).show();
        } else {
          summaryElement.text('').hide();
        }
      }
      selectInitial(filters.AnimeKindEnum.items, object.kind);
      selectInitial(filters.status.items, object.status);
      selectInitial(filters.sort.items, object.sort || 'popularity');
      selectInitial(filters.seasons.items, object.seasons);
      updateFilterSummary();
      function queryForShikimori() {
        var query = {};
        filters.AnimeKindEnum.items.forEach(function (a) {
          if (a.selected) query.kind = a.code;
        });
        filters.status.items.forEach(function (a) {
          if (a.selected) query.status = a.code;
        });
        (filters.kind.items || []).forEach(function (a) {
          if (a.selected) query.genre = a.id;
        });
        filters.sort.items.forEach(function (a) {
          if (a.selected) query.sort = a.code;
        });
        filters.seasons.items.forEach(function (a) {
          if (a.selected) query.seasons = a.code;
        });
        return query;
      }
      function selected(where) {
        var title = [];
        where.items.forEach(function (a) {
          if (a.selected || a.checked) title.push(a.title);
        });
        where.subtitle = title.length ? title.join(', ') : 'Не выбрано';
      }
      function select(where, a) {
        where.forEach(function (element) {
          element.selected = false;
        });
        a.selected = true;
      }
      function submenu(item, main) {
        Lampa.Select.show({
          title: item.title,
          items: item.items,
          onBack: main,
          onSelect: function onSelect(a) {
            select(item.items, a);
            main();
          }
        });
      }
      function mainMenu() {
        for (var i in filters) selected(filters[i]);
        Lampa.Select.show({
          title: 'Фильтры',
          items: [{
            title: 'Применить фильтры',
            searchShikimori: true
          }, {
            title: 'Сбросить фильтры',
            resetShikimori: true
          }, filters.status, filters.AnimeKindEnum, filters.kind, filters.sort, filters.seasons, {
            title: 'Очистить кэш сопоставлений',
            clearShikimoriCache: true
          }],
          onBack: function onBack() {
            Lampa.Controller.toggle("content");
          },
          onSelect: function onSelect(a) {
            if (a.searchShikimori) {
              search();
            } else if (a.resetShikimori) {
              openCatalog();
            } else if (a.clearShikimoriCache) {
              confirmClearCache();
            } else submenu(a, mainMenu);
          }
        });
      }
      function confirmClearCache() {
        Lampa.Select.show({
          title: 'Очистить кэш сопоставлений?',
          items: [{
            title: 'Очистить',
            confirmClear: true
          }, {
            title: 'Отмена',
            cancelClear: true
          }],
          onBack: mainMenu,
          onSelect: function onSelect(a) {
            if (a.confirmClear) {
              clearShikimoriCaches();
              Lampa.Noty.show('Кэш сопоставлений очищен');
              mainMenu();
            } else {
              mainMenu();
            }
          }
        });
      }
      function sectionsMenu() {
        Lampa.Select.show({
          title: 'Разделы',
          items: [{
            title: 'Популярное',
            params: {
              sort: 'popularity'
            }
          }, {
            title: 'Сейчас выходит',
            params: {
              status: 'ongoing',
              sort: 'popularity'
            }
          }, {
            title: 'Текущий сезон',
            params: {
              seasons: getSeasonForDate(new Date()),
              sort: 'popularity'
            }
          }, {
            title: 'Анонсы',
            params: {
              status: 'anons',
              sort: 'popularity'
            }
          }, {
            title: 'Лучшие по рейтингу',
            params: {
              sort: 'ranked'
            }
          }, {
            title: 'Фильмы',
            params: {
              kind: 'movie',
              sort: 'popularity'
            }
          }, {
            title: 'Случайное аниме',
            params: {
              sort: 'random'
            }
          }],
          onBack: function onBack() {
            Lampa.Controller.toggle('content');
          },
          onSelect: function onSelect(a) {
            openCatalog(a.params);
          }
        });
      }
      openFilters = mainMenu;
      function search() {
        var query = queryForShikimori();
        var params = {
          url: '',
          title: 'Shikimori by WaterFAQ',
          component: 'LMEShikimori',
          page: 1,
          sort: 'popularity'
        };

        // Добавляем параметры только если они существуют
        if (query.kind) {
          params.kind = query.kind;
        }
        if (query.status) {
          params.status = query.status;
        }
        if (query.genre) {
          params.genre = query.genre;
        }
        if (query.sort) {
          params.sort = query.sort;
        }
        if (query.seasons) {
          params.seasons = query.seasons;
        }
        openCatalog(params);
      }
      serverElement.on('hover:enter', function () {
        mainMenu();
      });
      sectionsElement.on('hover:enter', function () {
        sectionsMenu();
      });
      var homeElement = head.find('.LMEShikimori__home');
      homeElement.on('hover:enter', function () {
        openCatalog();
      });
    };
    this.empty = function (result) {
      var _this = this;
      var filtered = result === true && hasActiveFilters();
      if (!filtered) {
        var empty = new Lampa.Empty(result === true ? {} : {title: 'Не удалось загрузить каталог', descr: result, text: result});
        var rendered = $(empty.render(true));
        html.append(rendered);
        this.start = empty.start.bind(empty);
        this.activity.loader(false);
        this.activity.toggle();
        return rendered.find('.empty__descr');
      }
      var panel = $("<div class='LMEShikimori-empty'><div class='LMEShikimori-empty__title'></div><div class='simple-button selector'></div></div>");
      panel.find('.LMEShikimori-empty__title').text('По выбранным фильтрам ничего не найдено');
      var button = panel.find('.selector');
      button.text('Сбросить фильтры');
      button.on('hover:enter', function () {
        openCatalog();
      });
      html.append(panel);
      this.start = function () {
        var active = Lampa.Activity.active();
        if (!active || active.activity !== _this.activity) return;
        Lampa.Controller.add('content', {
          toggle: function () {
            Lampa.Controller.collectionSet(panel);
            Lampa.Controller.collectionFocus(button[0], panel);
          },
          left: function () { Lampa.Controller.toggle('menu'); },
          back: _this.back
        });
        Lampa.Controller.toggle('content');
      };
      this.activity.loader(false);
      this.activity.toggle();
    };

    //Catalog build
    this.body = function (data) {
      var _this = this;
      data.forEach(function (anime) {
        var item = new Card(anime, userLang);
        item.render(true).on("hover:focus", function () {
          last = item.render()[0];
          active = items.indexOf(item);
          scroll.update(items[active].render(true), true);
        }).on("hover:enter", function () {
          if (opening) return;
          opening = true;
          $('body').addClass('shikimori-opening');
          setShikimoriLoadingStage('Ищем карточку в TMDB…');
          _this.activity.loader(true);
          currentSearch = API.search(anime, function (keepLoading) {
            currentSearch = null;
            opening = false;
            if (!keepLoading) {
              _this.activity.loader(false);
              clearShikimoriLoadingStage();
            }
          }, function (text) {
            setShikimoriLoadingStage(text);
          });
        });
        body.append(item.render(true));
        items.push(item);
      });
    };
    this.start = function () {
      if (Lampa.Activity.active().activity !== this.activity) return;
      opening = false;
      currentSearch = null;
      this.activity.loader(false);
      clearShikimoriLoadingStage();
      Lampa.Controller.add("content", {
        toggle: function toggle() {
          Lampa.Controller.collectionSet(scroll.render());
          Lampa.Controller.collectionFocus(last || false, scroll.render());
        },
        left: function left() {
          if (Navigator.canmove("left")) Navigator.move("left");else Lampa.Controller.toggle("menu");
        },
        right: function right() {
          var card = focusedCard();
          if (isRightmostInRow(card)) {
            openFilters();
          } else if (Navigator.canmove("right")) {
            Navigator.move("right");
          } else {
            openFilters();
          }
        },
        up: function up() {
          var card = focusedCard();
          if (isFirstRow(card)) {
            Lampa.Controller.collectionFocus(head.find('.LMEShikimori__home')[0], scroll.render());
          } else if (Navigator.canmove("up")) {
            Navigator.move("up");
          } else {
            Lampa.Controller.toggle("head");
          }
        },
        down: function down() {
          if (Navigator.canmove("down")) Navigator.move("down");
        },
        back: this.back
      });
      Lampa.Controller.toggle("content");
    };
    this.back = function () {
      stopOpening();
      Lampa.Activity.backward();
    };
    this.pause = function () {};
    this.stop = function () {};
    this.render = function (js) {
      return js ? html : $(html);
    };
    this.destroy = function () {
      stopOpening();
      if (catalogRequest) catalogRequest.abort();
      if (healthRequest) healthRequest.abort();
      network.clear();
      Lampa.Arrays.destroy(items);
      scroll.destroy();
      html.remove();
      items = null;
      network = null;
    };
  }

  function Component() {
    var cache = shikimoriRuntimeFullCache;
    var studioJobs = {};
    var SHOW_TRANSLATION_TEAMS = false;
    function normalizeTitle(value) {
      return String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/gi, ' ').replace(/\s+/g, ' ').trim();
    }
    function escapeHtml(value) {
      return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    }
    function getCardData(e) {
      var source = e.object.movie || e.object.card || e.object;
      var date = source.first_air_date || source.release_date || source.air_date || '';
      return {
        titles: [source.original_name, source.original_title, source.name, source.title].filter(Boolean),
        year: date ? parseInt(String(date).slice(0, 4), 10) : 0,
        method: e.object.method || source.media_type || (source.first_air_date ? 'tv' : source.release_date ? 'movie' : '')
      };
    }
    function getAnimeYear(item) {
      var date = item.aired_on || item.airedOn || '';
      if (typeof date === 'object' && date) return parseInt(date.year, 10) || 0;
      return date ? parseInt(String(date).slice(0, 4), 10) || 0 : 0;
    }
    function compatibleKind(kind, method) {
      if (!method) return true;
      if (method === 'movie') return kind === 'movie';
      return ['tv', 'ova', 'ona', 'special', 'tv_special'].indexOf(kind) !== -1;
    }
    function findConfidentMatch(items, cardData) {
      var wanted = cardData.titles.map(normalizeTitle).filter(Boolean);
      var matches = (Array.isArray(items) ? items : []).filter(function (item) {
        var names = [item.name, item.russian, item.english].map(normalizeTitle).filter(Boolean);
        var sameTitle = names.some(function (name) {
          return wanted.indexOf(name) !== -1;
        });
        var animeYear = getAnimeYear(item);
        var sameYear = !cardData.year || !animeYear || Math.abs(cardData.year - animeYear) <= 1;
        return sameTitle && sameYear && compatibleKind(item.kind, cardData.method);
      });
      return matches.length === 1 ? matches[0] : null;
    }
    function getSourceCandidates(e) {
      return [e.object.card, e.object.movie, e.object].filter(Boolean);
    }
    function getShikimoriValue(e, key) {
      var candidates = getSourceCandidates(e);
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i][key] !== undefined && candidates[i][key] !== null && candidates[i][key] !== '') return candidates[i][key];
      }
      return '';
    }
    function isLikelyAnime(e) {
      if (getShikimoriValue(e, 'shikimori_id')) return true;
      var candidates = getSourceCandidates(e);
      for (var i = 0; i < candidates.length; i++) {
        var source = candidates[i];
        var genreIds = Array.isArray(source.genre_ids) ? source.genre_ids : [];
        var genres = Array.isArray(source.genres) ? source.genres : [];
        var isAnimation = genreIds.indexOf(16) !== -1 || genres.some(function (genre) {
          return genre && Number(genre.id) === 16;
        });
        if (source.original_language === 'ja' && isAnimation) return true;
      }
      return false;
    }
    function applyRating(e, score, allowEmpty) {
      if (!e.object.activity) return;
      var root = e.object.activity.render();
      var rateLine = root.find('.full-start-new__rate-line');
      if (!rateLine.length) return;
      rateLine.find('.rate--shikimori').remove();
      var formattedScore = formatShikimoriScore(score);
      if (!formattedScore && !allowEmpty) return;
      var value = formattedScore ? escapeHtml(formattedScore) : '&nbsp;';
      var shikimoriRate = $('<div class="full-start__rate rate--shikimori"><div>' + value + '</div><div>Shiki</div></div>');
      var firstMeta = rateLine.find('.full-start__pg, .full-start__status').first();
      if (firstMeta.length) {
        shikimoriRate.insertBefore(firstMeta);
      } else {
        rateLine.append(shikimoriRate);
      }
    }
    function applyStudios(details, response) {
      details.find('.shikimori-studios').remove();
      var studios = Array.isArray(response.seriesStudios || response.studios) ? (response.seriesStudios || response.studios).map(function (studio) {
        return typeof studio === 'string' ? studio : studio && (studio.name || studio.filtered_name);
      }).filter(Boolean) : [];
      if (!studios.length) return;
      var block = $('<div class="full-descr__info shikimori-studios"><div class="full-descr__info-name">' + (studios.length > 1 ? 'Студии' : 'Студия') + '</div><div class="full-descr__info-body">' + escapeHtml(studios.join(', ')) + '</div></div>');
      var countries = details.find('.full--countries').first();
      var baseInfo = details.find('.full-descr__info').not('.shikimori-studios, .shikimori-dubbers, .shikimori-subbers');
      if (countries.length) {
        block.insertAfter(countries);
      } else if (baseInfo.length >= 2) {
        block.insertAfter(baseInfo.eq(1));
      } else if (baseInfo.length) {
        block.insertAfter(baseInfo.last());
      } else {
        details.append(block);
      }
    }
    // Обходим только прямые продолжения/предыстории сериалов.
    // Результат обновляет исключительно студии, не рейтинг исходной части.
    function collectSeriesStudios(e, id, response) {
      var method = getCardData(e).method;
      if (method !== 'tv' || !id) return;
      var key = String(id);
      function display(names) {
        var root = e.object.activity && e.object.activity.render();
        if (root) applyStudios(root.find('.full-descr__details').first(), {seriesStudios: names});
      }
      var stored = getPersistentEntry(SHIKIMORI_STUDIOS_CACHE_KEY, key);
      if (stored) { display(stored.studios); return; }
      if (studioJobs[key]) { studioJobs[key].push(display); return; }
      studioJobs[key] = [display];
      var queue = [id], seen = {}, names = [], failed = false, count = 0;
      function addStudios(data) {
        (data.studios || []).forEach(function (studio) {
          var name = typeof studio === 'string' ? studio : studio.name || studio.filtered_name;
          if (name && !names.some(function (value) { return value.toLowerCase() === name.toLowerCase(); })) names.push(name);
        });
      }
      addStudios(response);
      function publish() {
        studioJobs[key].forEach(function (callback) { callback(names); });
      }
      function finish() {
        publish();
        if (!failed && !queue.length) setPersistentEntry(SHIKIMORI_STUDIOS_CACHE_KEY, key, {studios: names});
        delete studioJobs[key];
      }
      function later() { setTimeout(next, 450); }
      function related(current) {
        shikimoriAjax({url: '/animes/' + current + '/related', method: 'GET', timeout: 7000}).done(function (links) {
          if (!Array.isArray(links)) { failed = true; later(); return; }
          links.forEach(function (link) {
            var anime = link.anime;
            if (anime && (link.relation === 'Prequel' || link.relation === 'Sequel') && (anime.kind === 'tv' || anime.kind === 'ona') && !seen[anime.id] && queue.indexOf(anime.id) === -1) queue.push(anime.id);
          });
          later();
        }).fail(function () { failed = true; later(); });
      }
      function next() {
        if (!queue.length || count >= 40) { finish(); return; }
        var current = queue.shift();
        if (seen[current]) { later(); return; }
        seen[current] = true;
        count++;
        if (String(current) === key && response.studios) { related(current); return; }
        shikimoriAjax({url: '/animes/' + current, method: 'GET', timeout: 7000}).done(function (data) {
          addStudios(data);
          publish();
          setTimeout(function () { related(current); }, 450);
        }).fail(function () { failed = true; later(); });
      }
      next();
    }
    function applyData(e, response) {
      if (!response || !e.object.activity) return;
      var root = e.object.activity.render();
      var details = root.find('.full-descr__details').first();
      if (!details.length) details = root.find('.full-descr__left').first();
      if (!details.length) return;
      details.find('.shikimori-dubbers, .shikimori-subbers').remove();
      applyStudios(details, response);
      if (SHOW_TRANSLATION_TEAMS && Array.isArray(response.fandubbers) && response.fandubbers.length) {
        details.append('<div class="full-descr__info shikimori-dubbers"><div class="full-descr__info-name">Команды озвучки</div><div class="full-descr__text">' + escapeHtml(response.fandubbers.join(', ')) + '</div></div>');
      }
      if (SHOW_TRANSLATION_TEAMS && Array.isArray(response.fansubbers) && response.fansubbers.length) {
        details.append('<div class="full-descr__info shikimori-subbers"><div class="full-descr__info-name">Команды субтитров</div><div class="full-descr__text">' + escapeHtml(response.fansubbers.join(', ')) + '</div></div>');
      }
      applyRating(e, response.score, true);
      collectSeriesStudios(e, response.shikimoriId || response.id || getShikimoriValue(e, 'shikimori_id'), response);
    }
    function cacheFullData(cacheKey, response, shikimoriId) {
      var stored = {
        score: response.score || '',
        studios: Array.isArray(response.studios) ? response.studios : [],
        fandubbers: Array.isArray(response.fandubbers) ? response.fandubbers : [],
        fansubbers: Array.isArray(response.fansubbers) ? response.fansubbers : [],
        shikimoriId: shikimoriId
      };
      cache[cacheKey] = stored;
      setPersistentEntry(SHIKIMORI_FULL_CACHE_KEY, cacheKey, stored);
    }
    function loadAnime(e, id, cacheKey) {
      shikimoriAjax({
        url: "/animes/".concat(id),
        method: 'GET',
        timeout: 7000
      }).done(function (response) {
        cacheFullData(cacheKey, response, id);
        var source = e.object.movie || e.object.card || e.object;
        var method = e.object.method || source.media_type || '';
        setPersistentEntry(SHIKIMORI_MAPPING_CACHE_KEY, String(id), {
          tmdbId: e.object.id,
          method: method
        });
        applyData(e, response);
      }).fail(function () {
        console.error('Shikimori', 'Ошибка получения данных аниме');
      });
    }
    function fallbackSearch(e, cacheKey) {
      var cardData = getCardData(e);
      var queries = cardData.titles.filter(function (value, index, list) {
        return value && list.indexOf(value) === index;
      });
      function next(index) {
        if (index >= queries.length) {
          return;
        }
        shikimoriAjax({
          url: '/animes?limit=10&search=' + encodeURIComponent(queries[index]),
          method: 'GET',
          timeout: 5000
        }).done(function (items) {
          var match = findConfidentMatch(items, cardData);
          if (match) loadAnime(e, match.id, cacheKey);else next(index + 1);
        }).fail(function () {
          next(index + 1);
        });
      }
      next(0);
    }
    Lampa.Listener.follow('full', function (e) {
      if (e.type !== 'complite') return;
      clearShikimoriLoadingStage();
      if (!e.object || !e.object.id) return;
      var source = e.object.movie || e.object.card || e.object;
      var method = e.object.method || source.media_type || '';
      var cacheKey = method + ':' + e.object.id;
      var directScore = getShikimoriValue(e, 'shikimori_score');
      var directId = getShikimoriValue(e, 'shikimori_id');
      if (directScore || isLikelyAnime(e)) applyRating(e, directScore, true);
      if (Object.prototype.hasOwnProperty.call(cache, cacheKey)) {
        if (cache[cacheKey]) applyData(e, cache[cacheKey]);
        if (cache[cacheKey] && !cache[cacheKey].studiosChecked && !(cache[cacheKey].studios || []).length && (directId || cache[cacheKey].shikimoriId)) {
          cache[cacheKey].studiosChecked = true;
          loadAnime(e, directId || cache[cacheKey].shikimoriId, cacheKey);
        }
        return;
      }
      var persistentData = getPersistentEntry(SHIKIMORI_FULL_CACHE_KEY, cacheKey);
      if (persistentData) {
        cache[cacheKey] = persistentData;
        applyData(e, persistentData);
        if (!(persistentData.studios || []).length && (directId || persistentData.shikimoriId)) {
          persistentData.studiosChecked = true;
          loadAnime(e, directId || persistentData.shikimoriId, cacheKey);
        }
        return;
      }
      if (directId) {
        loadAnime(e, directId, cacheKey);
        return;
      }
      $.ajax({
        url: "https://arm.haglund.dev/api/v2/themoviedb?id=".concat(e.object.id),
        method: 'GET',
        timeout: 5000
      }).done(function (mapping) {
        if (Array.isArray(mapping) && mapping.length && mapping[0].myanimelist) {
          loadAnime(e, mapping[0].myanimelist, cacheKey);
        } else {
          fallbackSearch(e, cacheKey);
        }
      }).fail(function () {
        fallbackSearch(e, cacheKey);
      });
    });
  }

  function add() {
    var button = $("<li class=\"menu__item selector\">\n            <div class=\"menu__ico\">\n                "+ SHIKIMORI_ICON +"\n            </div>\n            <div class=\"menu__text\">Shikimori</div>\n        </li>");
    button.on("hover:enter", function () {
      Lampa.Activity.push({
        url: '',
        title: 'Shikimori by WaterFAQ',
        component: 'LMEShikimori',
        page: 1,
        sort: 'popularity'
      });
    });
    $(".menu .menu__list").eq(0).append(button);
  }
  function startPlugin() {
    window.plugin_shikimori_ready = true;
    var manifest = {
      type: "other",
      version: "1.1.4",
      name: "Каталог Shikimori",
      description: "Каталог аниме Shikimori by WaterFAQ",
      component: "LMEShikimori"
    };
    Lampa.Manifest.plugins = manifest;
    shikimoriSettings();
    //Set Style and Template
    Lampa.Template.add('LMEShikimoriStyle', "<style>\n            .LMEShikimori-catalog--list .LMEShikimori.card{box-sizing:border-box;z-index:1}.LMEShikimori-catalog--list .LMEShikimori.card.focus,.LMEShikimori-catalog--list .LMEShikimori.card.hover{z-index:10}.LMEShikimori-catalog--list .LMEShikimori.card__title{display:-webkit-box;height:3.6em;min-height:3.6em;max-height:3.6em;line-height:1.2;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-clamp:3;overflow:hidden;text-overflow:ellipsis}.LMEShikimori-catalog--list .LMEShikimori.card__age{height:1.08em;visibility:hidden}.LMEShikimori-head.torrent-filter{margin-left:1.5em;display:flex;flex-wrap:wrap;align-items:center}.LMEShikimori-filter-summary{display:none;flex-basis:100%;width:100%;margin-top:.65em;font-size:1.05em;line-height:1.35;color:rgba(255,255,255,.8);white-space:normal}.LMEShikimori-empty{padding:3em 1.5em}.LMEShikimori-empty__title{font-size:1.4em;margin-bottom:1.2em}.LMEShikimori-empty .simple-button{display:inline-block}.LMEShikimori.card__type{background:#ff4242;color:#fff}.LMEShikimori .card__season{position:absolute;left:-.8em;top:3.4em;padding:.4em;background:#05f;color:#fff;font-size:.8em;-webkit-border-radius:.3em;border-radius:.3em;max-width:85%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;z-index:2}.LMEShikimori .card__status{position:absolute;left:-.8em;bottom:1em;padding:.4em;color:#000;font-size:.8em;-webkit-border-radius:.3em;border-radius:.3em;max-width:85%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;z-index:2}.LMEShikimori .card__status--ongoing{background:#57f570;color:#17491c}.LMEShikimori .card__status--released{background:#ffe216;color:#000}.LMEShikimori .card__status--anons{background:#9b6dff;color:#fff}.LMEShikimori .card__status--unknown{background:#777;color:#fff}.LMEShikimori.card__season.no-season{display:none}body.shikimori-opening .activity--load .activity__loader::after{position:absolute;left:0;right:0;top:calc(50% + 2.5em);text-align:center;color:#fff;font-size:1.15em;font-weight:400;line-height:1.3}body.shikimori-stage-search .activity--load .activity__loader::after{content:'Ищем карточку в TMDB…'}body.shikimori-stage-check .activity--load .activity__loader::after{content:'Проверяем найденную карточку…'}body.shikimori-stage-retry .activity--load .activity__loader::after{content:'Повторяем поиск…'}body.shikimori-stage-open .activity--load .activity__loader::after{content:'Открываем карточку…'}@media screen and (min-width:768px){.LMEShikimori-catalog--tv .LMEShikimori.card{width:16.666666%}}\n        </style>");
    Lampa.Template.add("LMEShikimori-Card", "<div class=\"LMEShikimori card selector layer--visible layer--render\">\n                <div class=\"LMEShikimori card__view\">\n                    <img src=\"{img}\" class=\"LMEShikimori card__img\" />\n                    <div class=\"LMEShikimori card__type\">{type}</div>\n                    <div class=\"LMEShikimori card__vote\">{rate}</div>\n                    <div class=\"LMEShikimori card__season\">{season}</div>\n                    <div class=\"LMEShikimori card__status card__status--{status_class}\">{status}</div>\n                </div>\n                <div class=\"LMEShikimori card__title\">{title}</div>\n                <div class=\"LMEShikimori card__age\">&nbsp;</div>\n            </div>");
    Lampa.Component.add(manifest.component, Component$1);
    //Set Franchise for FullCard
    Component();
    //Set menu
    $('body').append(Lampa.Template.get('LMEShikimoriStyle', {}, true));
    if (window.appready) add();else {
      Lampa.Listener.follow("app", function (e) {
        if (e.type === "ready") add();
      });
    }
  }
  if (!window.plugin_shikimori_ready) startPlugin();

})();

