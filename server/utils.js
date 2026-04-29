exports.rand = (a,b)=>Math.random()*(b-a)+a;
exports.clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
exports.dist = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y);