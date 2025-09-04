"use strict";
class father {
    property;
    propertycost;
    bike;
    constructor(property, propertycost, bike) {
        this.property = property;
        this.propertycost = propertycost;
        this.bike = bike;
    }
    getproperty() {
        return this.property;
    }
    getbike() {
        return this.bike;
    }
    getpropertycost() {
        return this.propertycost;
    }
}
let son = new father("House", 500000, "Yamaha");
console.log('Print :   ', son.getproperty());
