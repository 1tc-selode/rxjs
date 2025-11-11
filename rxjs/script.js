const {interval, fromEvent, from, of, ajax} = rxjs;
const {
    map,
    take,
    filter,
    tap,
    mergeMap,
    switchMap,
    catchError,
    takeUntil
} = rxjs.operators;

of(1,2,3,4,5).subscribe(x=> console.log(x*10));

of('alma', 'banan', 'citrom').subscribe((gyumi) => console.log((gyumi).toUpperCase()));

of(1, 5, 8, 12, 20).pipe(
    filter((szam) => (szam) <= 10)
).subscribe((szam) => console.log((szam)))

from([2, 3, 4, 10, 12, 15]).pipe(
    filter((n) => (n) % 2 == 0),
    map((n) => (n)*(n))
).subscribe(
    (n) => console.log((n))
);

// interval(1000).pipe(
//     take(5)
// ).subscribe((x) => console.log((x)+1));

of('A', 'B', 'C').pipe(
    tap((betu) => console.log("epp most jott meg: "+(betu))
));

from([1,2,3,4]).pipe(
    tap((x) => console.log('eredeti:', x)),
    map((x) => x * 2),
).subscribe((x) => console.log('ketszerese:', x));

// hibas
// from([1000, 2000, 3000]).pipe(
//     mergeMap(x=>interval(x))
// ).subscribe((x) => console.log((x)));




console.log("masodik feladat")

of('Start', 'Middle', 'End').subscribe(
    (x)=> console.log(x)
);

from([1,2,3,4,5]).pipe(
    map((n) => (n)*2)
).subscribe(
    (n) => console.log((n))
);

//interval(1000).subscribe((x) => console.log((x)+1));

// interval(1000).pipe(
//     take(5)
// ).subscribe((x) => console.log((x)+1));



fromEvent(
    document.getElementById("btn"), "click"
).interval(1000).pipe(
    take(5)
).subscribe((x) => console.log((x)));