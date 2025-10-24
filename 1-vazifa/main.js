
    function hisobla() {
      const c = parseFloat(document.getElementById('selsiy').value);
      const f = (c * 9 / 5) + 32;
      document.getElementById('farangeyt').textContent = f.toFixed(1) + " F";
    }
