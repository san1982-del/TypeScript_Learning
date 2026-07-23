

//interface: prototypes for the objects and classess
//can not create object of Interface
//only method declaration: no method body/business logic.

//Interface with Objects:

interface RBI{

    withdrawal(): void;
}

interface USBank extends RBI{
    deposit():void;
    changePin():void;
}

interface IndiaBank extends RBI{
    Balanceenquiry():void;
    CheckDeosit():void;
}

interface GermanBank extends RBI{
    ParallelDeposit():void;
    CashDeosit():void;
}

class SBIBank implements USBank, IndiaBank,GermanBank{
    deposit(): void {
        console.log("SBI-Deposit");
    }
    changePin(): void {
         console.log("SBI- ChangePin");
    }
    withdrawal(): void {
         console.log("SBI- Withdrawal");
    }
    Balanceenquiry(): void {
         console.log("SBI- Balance Enquiry");
    }
    CheckDeosit(): void {
        console.log("SBI- Check Deposit");
    }
    
    ParallelDeposit(): void {
         console.log("SBI- Paraallel Deposit");
    }
    CashDeosit(): void {
         console.log("SBI- Cash Deposit");
    }
  
    
}

let sbi: SBIBank = new SBIBank();
sbi.Balanceenquiry();
sbi.CashDeosit();
sbi.CheckDeosit();
sbi.ParallelDeposit();
sbi.changePin();
sbi.deposit();
sbi.withdrawal();

let usb:USBank = new SBIBank();
usb.changePin();
usb.withdrawal();