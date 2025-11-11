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

const btn = document.getElementById('btn');
const stopBtn = document.getElementById('stopBtn');
const output = document.getElementById('output');

//currenttime
//takeUntilStop$ = fromEvent(stopBtn, 'click');
/*
const currentTime$ = interval(1000).subscribe((i) => console.log(new Date().toLocaleTimeString()));

currentTime$.pipe(
    takeUntil(fromEvent(stopBtn, 'click'))
);
 */


from([1,2,3,4,5]).pipe(
    take(5),
    map((x) => x * 2),
).subscribe((x)=> console.log('kettes szorzo',  x));