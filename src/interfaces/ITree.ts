export interface ITree {
  id: string;
  name: string;
  species: string;
  height: number;
  age: number;
  location: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateTreeDTO {
  name: string;
  species: string;
  height: number;
  age: number;
  location: string;
}

export interface IUpdateTreeDTO {
  name?: string;
  species?: string;
  height?: number;
  age?: number;
  location?: string;
}
