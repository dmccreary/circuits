// Static Chart.js figures for Chapter 11.
// Every curve is calculated from the transfer function given in the lesson.
(function () {
  'use strict';

  const CURVE = '#5A3EED';
  const PASSBAND = 'rgba(90, 62, 237, 0.10)';
  const INK = '#333333';
  const MUTED = '#666666';
  const GRID = '#E4E4E8';
  const FONT = 'Roboto, Arial, sans-serif';

  const dB = gain => 20 * Math.log10(gain);
  const signed = (v, digits) =>
    (v < 0 ? '\u2212' : v > 0 ? '+' : '') + Math.abs(v).toFixed(digits);

  // Points spaced evenly on a log axis from 10^a to 10^b
  function logSweep(a, b, perDecade, fn) {
    const points = [];
    const n = Math.round((b - a) * perDecade);
    for (let i = 0; i <= n; i++) {
      const x = Math.pow(10, a + i / perDecade);
      points.push({ x: x, y: fn(x) });
    }
    return points;
  }

  const isDecade = v => Math.abs(Math.log10(v) - Math.round(Math.log10(v))) < 1e-6;

  function logAxis(min, max, title, format) {
    return {
      type: 'logarithmic',
      min: min,
      max: max,
      title: { display: true, text: title, color: INK, font: { family: FONT, size: 13 } },
      // Label only the decades, so equal spacing is easy to see
      afterBuildTicks: axis => { axis.ticks = axis.ticks.filter(t => isDecade(t.value)); },
      ticks: { color: MUTED, font: { family: FONT, size: 12 }, maxRotation: 0, autoSkip: false, callback: format },
      grid: { color: GRID }
    };
  }

  function dbAxis(min, max, step, title) {
    return {
      min: min,
      max: max,
      title: { display: !!title, text: title, color: INK, font: { family: FONT, size: 13 } },
      ticks: { stepSize: step, color: MUTED, font: { family: FONT, size: 12 }, callback: v => signed(v, 0) },
      grid: { color: GRID }
    };
  }

  // Dashed horizontal reference line with an optional label at the left end
  const referenceLine = {
    id: 'referenceLine',
    beforeDatasetsDraw(chart, args, opts) {
      if (opts.value === undefined) return;
      const { ctx, chartArea: a, scales } = chart;
      const y = scales.y.getPixelForValue(opts.value);
      ctx.save();
      ctx.strokeStyle = MUTED;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(a.left, y);
      ctx.lineTo(a.right, y);
      ctx.stroke();
      if (opts.label) {
        ctx.fillStyle = MUTED;
        ctx.font = '12px ' + FONT;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(opts.label, a.left + 8, y - 4);
      }
      ctx.restore();
    }
  };

  // Shades each frequency range that the filter passes
  const passbands = {
    id: 'passbands',
    beforeDraw(chart, args, opts) {
      if (!opts.ranges) return;
      const { ctx, chartArea: a, scales } = chart;
      ctx.save();
      ctx.fillStyle = PASSBAND;
      opts.ranges.forEach(range => {
        const x0 = scales.x.getPixelForValue(range[0]);
        const x1 = scales.x.getPixelForValue(range[1]);
        ctx.fillRect(x0, a.top, x1 - x0, a.bottom - a.top);
      });
      ctx.restore();
    }
  };

  // Text beside each marked point, shortened where the chart is narrow
  const pointLabels = {
    id: 'pointLabels',
    afterDatasetsDraw(chart, args, opts) {
      if (!opts.labels) return;
      const { ctx, scales } = chart;
      ctx.save();
      ctx.fillStyle = INK;
      ctx.font = '500 13px ' + FONT;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      opts.labels.forEach(p => {
        const x = scales.x.getPixelForValue(p.x) + 10;
        const fits = x + ctx.measureText(p.text).width <= chart.width;
        ctx.fillText(fits ? p.text : p.short, x, scales.y.getPixelForValue(p.y) - 6);
      });
      ctx.restore();
    }
  };

  function baseOptions(title) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'nearest', axis: 'x', intersect: false },
      plugins: {
        legend: { display: false },
        title: { display: true, text: title, color: INK, font: { family: FONT, size: 15, weight: '500' }, padding: { bottom: 12 } },
        tooltip: { displayColors: false }
      }
    };
  }

  const curve = points => ({
    data: points, borderColor: CURVE, borderWidth: 2, pointRadius: 0, pointHitRadius: 12,
    pointHoverRadius: 4, pointHoverBackgroundColor: CURVE, fill: false, clip: 0
  });

  // ---- Section 11.4: H = 10 / (1 + jw/1000) ----
  function drawMagnitudePlot() {
    const canvas = document.getElementById('bode-magnitude-chart');
    if (!canvas) return;
    const gain = w => dB(10 / Math.sqrt(1 + Math.pow(w / 1000, 2)));
    const marks = [1000, 10000].map(w => ({ x: w, y: gain(w) }));
    const options = baseOptions('Magnitude of H = 10 / (1 + j\u03C9/1000)');
    options.scales = {
      x: logAxis(10, 100000, '\u03C9 (rad/s), log scale', v => Number(v).toLocaleString('en-US')),
      y: dbAxis(-30, 30, 10, 'Magnitude (dB)')
    };
    options.plugins.referenceLine = { value: 0, label: 'Unity gain, 0 dB' };
    options.plugins.pointLabels = { labels: [
      { x: marks[0].x, y: marks[0].y, text: 'Corner: 1,000 rad/s, +17 dB', short: 'Corner, +17 dB' },
      { x: marks[1].x, y: marks[1].y, text: '10,000 rad/s, 0 dB', short: '0 dB' }
    ] };
    options.plugins.tooltip.filter = item => item.datasetIndex === 0;
    options.plugins.tooltip.callbacks = {
      title: items => items.length ? '\u03C9 = ' + Number(items[0].parsed.x.toPrecision(3)).toLocaleString('en-US') + ' rad/s' : '',
      label: item => signed(item.parsed.y, 1) + ' dB'
    };
    new Chart(canvas, {
      type: 'line',
      data: { datasets: [
        curve(logSweep(1, 5, 50, gain)),
        { data: marks, showLine: false, pointRadius: 5, pointHoverRadius: 5, pointBackgroundColor: CURVE, pointBorderColor: '#ffffff', pointBorderWidth: 2 }
      ] },
      options: options,
      plugins: [referenceLine, pointLabels]
    });
  }

  // ---- Section 11.9: the four basic filter types ----
  // u is frequency divided by the cutoff (low-pass, high-pass) or center
  // frequency (band-pass, band-reject). Both band filters use Q = 0.5.
  function drawFilterTypes() {
    const Q = 0.5;
    const detune = u => Q * (u - 1 / u);
    const fL = Math.SQRT2 - 1;   // band edges for Q = 0.5
    const fH = Math.SQRT2 + 1;
    const LO = 0.01, HI = 100;
    const types = [
      { id: 'filter-lowpass-chart', title: 'Low-pass', ref: 'c', pass: [[LO, 1]], gain: u => 1 / Math.sqrt(1 + u * u) },
      { id: 'filter-highpass-chart', title: 'High-pass', ref: 'c', pass: [[1, HI]], gain: u => u / Math.sqrt(1 + u * u) },
      { id: 'filter-bandpass-chart', title: 'Band-pass', ref: '0', pass: [[fL, fH]], gain: u => 1 / Math.sqrt(1 + Math.pow(detune(u), 2)) },
      { id: 'filter-bandreject-chart', title: 'Band-reject', ref: '0', pass: [[LO, fL], [fH, HI]], gain: u => Math.abs(detune(u)) / Math.sqrt(1 + Math.pow(detune(u), 2)) }
    ];
    types.forEach(t => {
      const canvas = document.getElementById(t.id);
      if (!canvas) return;
      const sub = t.ref === 'c' ? 'f\u1D04' : 'f\u2080';
      const options = baseOptions(t.title);
      options.scales = {
        x: logAxis(LO, HI, 'Frequency \u00F7 ' + (t.ref === 'c' ? 'cutoff' : 'center'), v => String(Number(v))),
        y: dbAxis(-40, 10, 10, 'Gain (dB)')
      };
      options.plugins.referenceLine = { value: -3 };
      options.plugins.passbands = { ranges: t.pass };
      options.plugins.tooltip.callbacks = {
        title: items => items.length ? Number(items[0].parsed.x.toPrecision(2)) + ' \u00D7 ' + sub : '',
        label: item => item.parsed.y < -100 ? 'No output' : signed(item.parsed.y, 1) + ' dB'
      };
      // The ideal notch has zero output at the center, so stop at -200 dB
      const points = logSweep(-2, 2, 50, u => Math.max(dB(t.gain(u)), -200));
      new Chart(canvas, { type: 'line', data: { datasets: [curve(points)] }, options: options, plugins: [passbands, referenceLine] });
    });
  }

  function start() {
    if (typeof Chart === 'undefined') return;   // the fallback text in each canvas remains
    drawMagnitudePlot();
    drawFilterTypes();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
