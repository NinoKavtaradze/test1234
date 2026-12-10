//1.Დაბეჭდეთ რიცხვები 2 დან 8 მდე

for (let i = 2;
         i <= 8;
         i++
        )

{
  console.log(i);

}

//2.5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
for (let i = 5;
         i <=35;
        i += 4
)
{
  console.log(i);
}

//3.3. დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი

let product = 1;

for (let i= 3;
         i <= 8;
         i++
)
{
  product *=i;
}
console.log(product);

//4.. Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)

let person = {
  firstName: "Nino",
lastName: "Kavtaradze",
age:22
};

console.log(person.firstName + " " + person.lastName);

//5.დაბეჭდეთ ბონუსი: თუ ხელფასი არის 1000 - ბონუსი ხელფასის 20%ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
//ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
//თუ ხელფასი 5000 მეტია - ბონუსი არის 0


//6.დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.

let fruits = ["Apple", "Banana", "Orange"];

for (let i = 0;
         i < fruits.length;
        i++
        
)
{
  console.log(fruits[i]);
}


//7. დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits

//8.დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი

let sum = 0;
for (let i = 1;
        i <= 34;
        i++
)
{
  sum += i;
}
  console.log(sum);