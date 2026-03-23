class student{
    constructor(name , age , grade){
        this.name=name;
        this.age=age;
        this.grade=grade;
    }
    inroduce(){
        console.log("Hello"+" "+"I am "+ this.name+" "+ "my age is"+ " "+ this.age);
    }
    promote(newgrade){
        this.grade=newgrade;
        console.log("i am promoted to grade" + this.grade);
    }
}

let student1=new student("Nikhil" , 26 , 13);

let student2= new student("Kavya", 25 , 12);

console.log(student1.inroduce());

student2.promote(27);



class student{
    constructor(name , age , grade){
        this.name=name;
        this.age=age;
        this.grade=grade;
    }
    inroduce(){
        console.log("Hello"+" "+"I am "+ this.name+" "+ "my age is"+ " "+ this.age);
    }
    promote(newgrade){
        this.grade=newgrade;
        console.log("i am promoted to grade" + this.grade);
    }
}

let student1=new student("Nikhil" , 26 , 13);

let student2= new student("Kavya", 25 , 12);

console.log(student1.inroduce());

student2.promote(27);




