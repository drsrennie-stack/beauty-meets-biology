/* Talks to the private recording storage. The key comes from the link (after #) and is never stored in this repo. */
window.Voice = (function () {
  var URL_ = 'https://gdklvwbbjfwwjeicfzcf.supabase.co/functions/v1/voice-studio';
  var h = new URLSearchParams(location.hash.slice(1));
  return {
    project: h.get('p') || '', key: h.get('k') || '',
    call: function (data) {
      var opt = { method: 'POST' };
      if (data instanceof FormData) { data.append('project', this.project); data.append('key', this.key); opt.body = data; }
      else { data.project = this.project; data.key = this.key; opt.headers = { 'Content-Type': 'application/json' }; opt.body = JSON.stringify(data); }
      return fetch(URL_, opt).then(function (r) { return r.json().then(function (j) { if (!r.ok || j.error) { var e = new Error(j.error || 'server'); throw e; } return j; }); });
    }
  };
})();
