// Test data for dev/smoke.js: a small library with every kind of book. Loaded before the app (addInitScript).
(()=>{ const t=new Date(), iso=d=>d.toISOString().slice(0,10), day=n=>{ const d=new Date(t); d.setDate(d.getDate()+n); return iso(d); };
  const today=iso(t), Y=t.getFullYear(), ym=String(Y).slice(2)+String(t.getMonth()+1).padStart(2,"0");
  const mon=(()=>{ const d=new Date(t); d.setDate(d.getDate()-((d.getDay()+6)%7)); return iso(d); })();
  const B={
    r1:{kind:"bok", title:"Circe", author:"Madeline Miller", gender:"f", lang:"Engelska", origLang:"Engelska", year:2018, pages:393, genres:["Fantasy"], source:"Broward", format:"EPUB", started:Y+"-01-02", read:Y+"-01-10", added:"2024-05-01"},
    r2:{kind:"bok", title:"Kartografen", author:"Anna Karlsson", gender:"f", lang:"Svenska", origLang:"Svenska", year:2023, pages:320, genres:["Thriller"], source:"Göteborg", format:"EPUB", started:"2023-09-01", read:"2023-09-01", added:"2023-01-01"},
    r3:{kind:"bok", title:"Leviathan Wakes", author:"James S. A. Corey", gender:"m", lang:"Engelska", origLang:"Engelska", year:2011, pages:561, genres:["Science fiction"], series:"The Expanse", num:"1", source:"Köpt", format:"Bok", started:Y+"-02-01", read:Y+"-02-20", rating:4.2, ratingForm:{overall:4}, added:"2022-01-01"},
    r4:{kind:"bok", title:"Omläst bok", author:"Bo Berg", gender:"m", lang:"Svenska", origLang:"Svenska", year:2015, pages:250, genres:["Deckare"], read:Y+"-03-15", started:Y+"-03-10", reads:[{started:"2016-04-01", read:"2016-04-05"}], added:"2016-01-01"},
    r5:{kind:"novella", title:"En kort novell", author:"Ann Kort", gender:"f", lang:"Svenska", origLang:"Svenska", year:2020, pages:90, source:"Alamosa", read:Y+"-04-01", added:"2020-01-01"},
    n1:{kind:"bok", title:"Pågående bok", author:"Karin Läsare", gender:"f", lang:"Engelska", origLang:"Engelska", year:2024, pages:400, started:day(-3), avail:[{id:"a1", type:"lan", lib:"Broward", loaned:day(-3)}], status:"Lånad", source:"Broward", added:"2025-02-01"},
    t1:{kind:"bok", title:"As You Wake, Break the Shell", author:"Becky Chambers", gender:"f", lang:"Engelska", origLang:"Engelska", year:2026, pages:480, status:"Ska köpas", avail:[{id:"a2", type:"finns", lib:"Broward"},{id:"a3", type:"fysisk", how:"köpt"}], added:"2026-10-13"},
    t2:{kind:"bok", title:"Moder blod", author:"Katarina Wennstam", gender:"f", lang:"Svenska", origLang:"Svenska", year:2025, pages:440, avail:[{id:"a4", type:"ko", lib:"Göteborg", weeks:4, set:day(-7)}], status:"On hold", added:"2025-06-01"},
    t3:{kind:"bok", title:"Taipei Story", author:"R.F. Kuang", gender:"f", lang:"Engelska", origLang:"Engelska", year:2026, pages:288, status:"Suspended", added:"2026-01-01"},
    t4:{kind:"bok", title:"Caliban's War", author:"James S.A. Corey", lang:"Engelska", year:2012, pages:595, series:"The Expanse", num:"2", added:"2023-01-01"},
    t5:{kind:"bok", title:"Infinity Gate", author:"M.R. Carey", origLang:"Engelska", year:2023, pages:1, filled:{pages:"Open Library"}, added:today},
    t6:{kind:"bok", title:"Mannen som slutade ljuga", author:"Ny Författare", added:"2025-01-01"},
    u1:{kind:"bok", title:"Kommande bok", author:"Madeline Miller", gender:"f", lang:"Engelska", origLang:"Engelska", release:day(60), added:day(-10)},
    d1:{kind:"bok", title:"Bortvald bok", author:"Cee Dee", dropped:{date:"2025-01-01", reason:"Lockar inte längre"}, added:"2024-01-01"}
  };
  window.FAKE_DOCS={
    books_0:{items:B},
    series_0:{items:{s1:{title:"Leviathan Wakes", author:"James S. A. Corey", series:"The Expanse", num:"1", year:"2011", read:true, inList:true}, s2:{title:"Caliban's War", author:"James S. A. Corey", series:"The Expanse", num:"2", year:"2012", read:false, inList:true}}},
    libraries:{list:[{name:"Broward", active:true, days:21},{name:"Göteborg", active:true, days:21},{name:"Colorado", active:false, days:21}]},
    plans:{months:{[ym]:[{title:"As You Wake, Break the Shell", pages:480, status:"Ska köpas"},{title:"Moder blod", pages:440},{title:"Circe", pages:393},{title:"Finns inte i listan", pages:200}]}},
    cleanState:{jobsDay:today, weekDone:mon, ignore:{}, seeded:{plan2611:true}, planGoodDaughter1:true},
    authors:{pref:{"madeline miller":"ja"}},
    settings:{}
  };
})();
