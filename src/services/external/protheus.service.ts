import axios, { AxiosInstance } from 'axios';
import { env } from "../../config/env";
import { 
  SalesTaxProduct, 
  SalesTaxRequest, 
  SalesTaxResponse 
} from '../../types/';

class ProtheusService {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = env.PROTHEUS_URL;

    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      headers: {
        common: {}
      }
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      (config) => {
        delete config.headers['Accept'];
        delete config.headers['User-Agent'];

        const curlCommand = this.generateCurl(config);
        console.log('🐍 CURL EQUIVALENTE:');
        console.log(curlCommand);
        console.log('---');

        console.log(`[SalesTax API] Fazendo requisição para: ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[SalesTax API] Erro na requisição:', error);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => {
        console.log(`[SalesTax API] Resposta recebida: ${response.status}`);
        return response;
      },
      (error) => {
        console.error('[SalesTax API] Erro na resposta:', {
          status: error.response?.status,
          data: error.response?.data,
          message: error.message
        });
        return Promise.reject(error);
      }
    );
  }

  private generateCurl(config: any): string {
    const headers = Object.entries(config.headers || {})
      .map(([key, value]) => `-H '${key}: ${value}'`)
      .join(' ');

    const data = config.data ? `--data '${JSON.stringify(config.data)}'` : '';

    return `curl -X ${config.method?.toUpperCase()} '${config.baseURL}${config.url}' ${headers} ${data}`;
  }

  async calculateSalesTax(salesData: SalesTaxRequest): Promise<SalesTaxResponse> {
      try {
      const response = await this.client.post<SalesTaxResponse>(
        '/rest/api/fat/v1/SalesTaxes',
        salesData,
        {
          headers: {
            'tenantId': env.PROTHEUS_TENANT_ID,
            'Authorization': `Basic ${env.PROTHEUS_BASIC_AUTH}`,
            'Content-Type': 'application/json'
          },
          maxRedirects: 5,
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Erro ao calcular imposto de venda:', error);
      throw new Error(error.response?.data?.message || error.message || 'Erro ao calcular imposto de venda');
    }
  }

  createSalesTaxPayload(
    salesType: string,
    payment: string,
    customerId: string,
    products: SalesTaxProduct[],
    freight: number = 0,
    customerUnit: string = '01',
    customerUnitDelivery: string = '01',
    customerIdDelivery: string = '000009'
  ): SalesTaxRequest {
    return {
      SalesType: salesType,
      Payment: payment,
      Freight: freight,
      CustomerUnitDelivery: customerUnitDelivery,
      CustomerUnit: customerUnit,
      CustomerIdDelivery: customerIdDelivery,
      CustomerId: customerId,
      ListofProducts: products
    };
  }

  createProduct(
    productId: string,
    unitaryValue: number,
    totalValue: number,
    quantity: number,
    operationType: string = '01',
    itemId: string = '01'
  ): SalesTaxProduct {
    return {
      UnitaryValue: unitaryValue,
      TotalValue: totalValue,
      Quantity: quantity,
      ProductId: productId,
      OperationType: operationType,
      ItemId: itemId
    };
  }
}

export default new ProtheusService();