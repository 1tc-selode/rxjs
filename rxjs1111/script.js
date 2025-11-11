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


var $celsius = 20;
of($celsius).subscribe(x=> console.log("1. ",($celsius*1.8)+32));

of(0, 10, 20, 30)
  .pipe(map(c => c * 1.8 + 32))
  .subscribe(f => console.log(`${f}°F`));



const people = [
  { name: 'Anna', age: 17 },
  { name: 'Béla', age: 22 },
  { name: 'Csaba', age: 15 },
];
from(people)
  .pipe(filter(p => p.age >= 18))
  .subscribe(p => console.log(p.name));


interval(5000)
  .pipe(
    take(5),
    map(() => 300 + Math.floor(Math.random() * 10))
  )
  .subscribe(price => console.log(`Árfolyam: ${price} Ft`));




let count = 0;
fromEvent(btn, 'click').pipe(
    map(()=> ++count)
).subscribe((n) =>
    output.innerHTML = "4. kattintasok szama: " + count
);


fromEvent(document, 'mousemove')
  .pipe(
    tap(() => console.log('👤 Aktív')),
    switchMap(() => interval(3000).pipe(take(1), tap(() => console.log('😴 Inaktív'))))
  )
  .subscribe();




of('product-42')
  .pipe(
    mergeMap(id =>
      Math.random() > 0.5
        ? of({ id, name: 'Laptop', price: 1200 })
        : throwError(() => new Error('Hálózati hiba'))
    ),
    catchError(err => of({ error: err.message }))
  )
  .subscribe(result => console.log(result));



fromEvent(document, 'mousemove')
  .pipe(
    take(10),
    map(ev => ev.clientX)
  )
  .subscribe(x => console.log('Egér X:', x));


from(['Anna', 'Béla', 'Csaba'])
  .pipe(
    mergeMap(name =>
      of(`Szia, ${name}!`).pipe(
        tap(() => console.log('Lekérés...')),
        delay(500 + Math.random() * 1000)
      )
    )
  )
  .subscribe(console.log);



fromEvent(document, 'click')
  .pipe(
    switchMap(() => of('📦 Adatok betöltve').pipe(delay(2000)))
  )
  .subscribe(console.log);




let attempt = 0;
of('fetch')
  .pipe(
    mergeMap(() => {
      attempt++;
      return Math.random() > 0.5
        ? of(`✅ Siker ${attempt}. próbálkozásra`)
        : throwError(() => new Error(`❌ Hiba (${attempt}. próbálkozás)`));
    }),
    catchError(err =>
      attempt < 3
        ? of(`Újrapróbálás (${attempt})...`).pipe(
            tap(() => console.log(err.message))
          )
        : of('💥 Feladás 3 próbálkozás után')
    )
  )
  .subscribe(console.log);



