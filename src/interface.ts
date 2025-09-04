interface grandfather{
    property : string;
    propertycost:number;
}
class father implements grandfather{
    property: string;
    propertycost: number;
    bike:string;
    constructor(property: string, propertycost: number,bike:string) {
        this.property = property;
        this.propertycost = propertycost;
        this.bike = bike;
    }
     getproperty():string {
        return this.property;
    }
    getbike():string {
        return this.bike;
    }       
    getpropertycost():number {
        return this.propertycost;
    }
}
let son = new father("House", 500000,"Yamaha");
console.log('Print :   ',son.getproperty());