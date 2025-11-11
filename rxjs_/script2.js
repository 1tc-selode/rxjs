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

const btn = document.getElementById('btn');
const output = document.getElementById('output');

of('alma', 'korte', 'barack').subscribe((gyumi) => console.log("gyümi: " +gyumi));

from([10,20,30]).subscribe((num) => console.log('szam: '+num));

from([1,2,3,4]).pipe(
    map((x) => x * 10),
).subscribe((x)=> console.log('tizvalami',  x));

from([1,2,3,4,5,6]).pipe(
    filter((x) => x % 2 === 0),
).subscribe((x) => console.log('paros:', x));

from([100,200,300]).pipe(
    tap((x) => console.log('eredeti:', x)),
    map((x) => x / 10),
).subscribe((x) => console.log('tizede:', x));

interval(1000).pipe(
    take(10),
).subscribe((i) => console.log('interval:', i));


let count = 0;

fromEvent(btn, 'click').pipe(
    map(()=> ++count)
).subscribe((n) =>
    output.innerHTML = "kattintasok szama: " + count
);