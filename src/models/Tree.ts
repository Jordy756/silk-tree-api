import { randomUUID } from 'crypto';
import { ITree, ICreateTreeDTO, IUpdateTreeDTO } from '../interfaces/ITree';

export class Tree implements ITree {
  public readonly id: string;
  public name: string;
  public species: string;
  public height: number;
  public age: number;
  public location: string;
  public readonly createdAt: Date;
  public updatedAt: Date;

  constructor(data: ICreateTreeDTO) {
    this.id = randomUUID();
    this.name = data.name;
    this.species = data.species;
    this.height = data.height;
    this.age = data.age;
    this.location = data.location;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  public update(data: IUpdateTreeDTO): void {
    if (data.name !== undefined) this.name = data.name;
    if (data.species !== undefined) this.species = data.species;
    if (data.height !== undefined) this.height = data.height;
    if (data.age !== undefined) this.age = data.age;
    if (data.location !== undefined) this.location = data.location;
    this.updatedAt = new Date();
  }

  public toJSON(): ITree {
    return {
      id: this.id,
      name: this.name,
      species: this.species,
      height: this.height,
      age: this.age,
      location: this.location,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
