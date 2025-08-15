/* Fuse.js v6.6.2 (example stub) */
/* Minimal stub providing Fuse constructor with search that does simple substring matching. For full features include the official Fuse.js library. */
function Fuse(list, opts){
  this.list = list || [];
  this.keys = (opts && opts.keys) || [];
}
Fuse.prototype.search = function(query){
  var q = query.toLowerCase();
  var out = [];
  for(var i=0;i<this.list.length;i++){
    var item = this.list[i];
    for(var k=0;k<this.keys.length;k++){
      var key = this.keys[k];
      var v = (item[key] || '').toLowerCase();
      if (v.indexOf(q) !== -1){ out.push({ item: item }); break; }
    }
  }
  return out;
};
