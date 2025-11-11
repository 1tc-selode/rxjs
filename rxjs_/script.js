const {interval, fromEvent, from, of, ajax} = rxjs;
const {
    map,
    take,
    filter,
    tap,
    mergeMap,
    switchMap,
    catchError,
} = rxjs.operators;

const szamlalo$ = interval(1000).pipe(
    filter(bemenet => bemenet % 2 === 0),
    map(bemenet => bemenet = "msp telt el")
);

 szamlalo$.subscribe((adat) => {
    console.log(adat);
 })

const kattintasokAdatfolyamat$ = fromEvent(document.getElementById("gomb"),"click").pipe(
    map(event=>{
        throw new Error("valami hiba tortent");
    }),
    take(5)
);

kattintasokAdatfolyamat$.subscribe({
    next: function(adatCsomag){
        console.log(adatCsomag)
    },
    error: function(){
        alert("hiba tortent " + hiba)
    },
    complete: function(){
        console.log("adatfolyam lezarva")
    }
});

const formElkuldve$ = fromEvent(
    document.getElementById("szin-form"), "submit"
).pipe(
    tap((event) => {
        event.preventDefault();
    }),
    map(event => event.target.elements.szin.value),
    mergeMap(szin => szamlalo$.pipe(
        map(szoveg => [szin, szoveg])
    ))
);

formElkuldve$.subscribe(([szin, szoveg]) => {
    console.log('%c' + szoveg, 'color: ' + szin);
});

const click$ = fromEvent(document.getElementById("gomb"), "click").pipe(
    switchMap(()=> httpKeres$)
);

const httpKeres$ = ajax.ajax("https://jsonplaceholder.typicode.com/posts").pipe(
    map(e => e.response)
);

click$.subscribe(adat => {
    console.log(adat);
});

httpKeres$.subscribe(adat => {
    console.log(adat);
});