

abstract class Employee{

    abstract jobDetail():void;
    empDetails():void{
        console.log("empl details")
        this.jobDetail();
    }
}

class subEmployee extends Employee{
    constructor(){
        super();
        console.log("child constructor")
    }
    jobDetail(): void {
        console.log('job detail')
    }
}

let sbemp: subEmployee = new subEmployee();
sbemp.jobDetail();
sbemp.empDetails();