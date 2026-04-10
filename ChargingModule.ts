function LogSlot(value: any, context: { name: string | symbol }) {
  const originalMethod = value;

  return function (this: any, ...args: any[]) {
    const timestamp = new Date().toISOString();
    console.log(`[LogSlot] Method: ${String(context.name)}, Time: ${timestamp}`);

    return originalMethod.apply(this, args);
  };
}

export type IchargingSlot = {
  id: number;
  vehicleNumber: string;
  chargingType: string;
};

export class BasicSlot implements IchargingSlot {
  id: number;
  vehicleNumber: string;
  chargingType: string;

  constructor(
    id: number,
    vehicleNumber: string,
    chargingType: string
  ) {
    this.id = id;
    this.vehicleNumber = vehicleNumber;
    this.chargingType = chargingType;
  }

  @LogSlot
  getSummary(): string {
    return `ID : ${this.id} Vehicle Number : ${this.vehicleNumber} ChargingType : ${this.chargingType}`;
  }
}

export class FastChargingSlot extends BasicSlot {
  chargingSpeed: number;

  constructor(
    id: number,
    vehicleNumber: string,
    chargingType: string,
    chargingSpeed: number
  ) {
    super(id, vehicleNumber, chargingType);
    this.chargingSpeed = chargingSpeed;
  }

  @LogSlot
  getSummary(): string {
    return `ID : ${this.id} Vehicle Number : ${this.vehicleNumber} ChargingType : ${this.chargingType} ChargingSpeed : ${this.chargingSpeed}`;
  }
}
