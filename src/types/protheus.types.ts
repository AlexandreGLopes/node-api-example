export interface SalesTaxProduct {
    UnitaryValue: number;
    TotalValue: number;
    Quantity: number;
    ProductId: string;
    OperationType: string;
    ItemId: string;
}

export interface SalesTaxRequest {
    SalesType: string;
    Payment: string;
    Freight: number;
    CustomerUnitDelivery: string;
    CustomerUnit: string;
    CustomerIdDelivery: string;
    CustomerId: string;
    ListofProducts: SalesTaxProduct[];
}

export interface SalesTaxResponse {
    TaxAmount?: number;
    TaxDetails?: any[];
    Success?: boolean;
    Message?: string;
}