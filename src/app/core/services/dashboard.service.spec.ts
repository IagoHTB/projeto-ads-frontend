import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DashboardService } from './dashboard.service';
import { environment } from '../../../environments/environment';

describe('DashboardService', () => {
  let service: DashboardService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(DashboardService);
    httpMock = TestBed.inject(HttpTestingController);
  });
  afterEach(() => httpMock.verify());

  it('deve consultar o resumo financeiro', () => {
    const resposta = { totalReceitas: 5000, totalDespesas: 1500, saldo: 3500 };
    let resultado: unknown;
    service.resumir(2026, 12).subscribe(dados => resultado = dados);
    const req = httpMock.expectOne(requisicao => requisicao.url === `${environment.apiUrl}/dashboard` && requisicao.params.get('ano') === '2026' && requisicao.params.get('mes') === '12');
    expect(req.request.method).toBe('GET');
    req.flush(resposta);
    expect(resultado).toEqual(resposta);
  });
});
