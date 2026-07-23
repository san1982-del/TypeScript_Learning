
//public, private, protected - access modifiers
//by default a method is public
class User{

    public testing():void{
        console.log('testing');
    }

    private coding():void{
        console.log('Coding');
    }

    public doCoding():void{

        this.coding();//encapsulation
    }

    protected managment(): void{
        console.log('management');
    }
}

//outside of the class
let u1:User = new User();

u1.testing();

class employee extends User{

    public working(): void{
        this.testing();
        this.managment();
        let emp:employee = new employee();

    }
}



