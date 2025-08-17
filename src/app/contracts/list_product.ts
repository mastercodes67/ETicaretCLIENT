export class  List_Product {
    id : string;
    name : string;
    stock : number;
    price : number;
    createdDate : Date;
    updatedDate : Date;
}

export class PaginatedList_Product {
    items: List_Product[];
    pageIndex: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
}