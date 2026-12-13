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

  // Shikimori 1.1.3, 2026-12-14. Shared Worker contract for independent clients.
  var SHIKIMORI_WORKER = 'https://shikimori.waterfaq.workers.dev';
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
            var items = catalog(response);
            if (!Array.isArray(items)) { onerror(previousError || 'invalid', previousError ? 'invalid' : null); return; }
            if (previousError) shikimoriDirectFallback = true;
            oncomplite(items);
          },
          error: function (xhr, status) {
            if (status !== 'abort') onerror(previousError || reason(xhr, status), previousError ? reason(xhr, status) : null);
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
      request = shikimoriWorkerGet('/v1/catalog?' + queryString)
        .done(function (response) {
          var items = catalog(response);
          if (Array.isArray(items)) oncomplite(items);
          else direct('invalid');
        }).fail(function (xhr, status) {
          if (status === 'abort') return;
          var failure = reason(xhr, status);
          if (failure === 'timeout' || failure === 'network' || failure === 'invalid' || xhr.status >= 500) direct(failure);
          else onerror(failure);
        });
    }
    loadCatalog();
    return {abort: function () { if (request) request.abort(); }};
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
      img: shikimoriPoster(data.poster && data.poster.originalUrl),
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
      catalogRequest = API.main(_objectSpread2(_objectSpread2({}, object), {}, {page: page}), function (result) {
        loadingPage = false;
        if (page > 1 && !result.length) {
          catalogEnded = true;
          return;
        }
        object.page = page;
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
          message += '. Прямой запрос: ' + directDetail + '.';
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
      version: "1.1.3",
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

