/* =========================================================
   SINGLETON PATTERN
   DataStore guarantees only ONE database object exists for the
   whole app. Every call to DataStore.getInstance() returns the
   same store, so all screens read and write the same data.
   ========================================================= */
const DataStore = (function(){
  let instance = null;

  function Store(){
    this.data = this.load();
  }
  Store.prototype.load = function(){
    try{
      const raw = localStorage.getItem(STORE_KEY);
      if(raw){ return JSON.parse(raw); }
    }catch(e){ console.warn('Could not read local storage, starting fresh.', e); }
    const fresh = seedData();
    this.data = fresh;
    this.save();
    return fresh;
  };
  Store.prototype.save = function(){
    try{
      localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
    }catch(e){ console.warn('Could not persist to local storage.', e); }
  };
  Store.prototype.reset = function(){
    this.data = seedData();
    this.save();
    return this.data;
  };

  return {
    getInstance: function(){
      if(!instance){ instance = new Store(); }
      return instance;
    }
  };
})();
