
export class Permission {
  id!: number;
  name!: string;
  category!: string;
}

export class Data {
  id!: number;
  permissionId!: number;
  view!: boolean;
  create!: boolean;
  edit!: boolean;
  delete!: boolean;
  unDelete!: boolean;
  print!: boolean;
  permission!: Permission;
  userId!:string
}
