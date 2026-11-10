import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ProjectService } from './project.service';
import { API_CONFIG } from '../../../core/api.config';
import { Project } from '../models/project.model';

describe('ProjectService', () => {
  let service: ProjectService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProjectService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(ProjectService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should request projects using GET', () => {
    service.getProjects().subscribe();

    const request = httpMock.expectOne(`${API_CONFIG.baseUrl}/projects`);

    expect(request.request.method).toBe('GET');

    request.flush({ data: [] });
  });

  it('should return projects from the API response', () => {
    const mockResponse : { data: Project[] } = { data: [] };

    let receivedResponse: { data: Project[] } | undefined;

    service.getProjects().subscribe((response) => {
      receivedResponse = response;
    });

    const request = httpMock.expectOne(`${API_CONFIG.baseUrl}/projects`);

    request.flush(mockResponse);

    expect(receivedResponse).toEqual(mockResponse);
  });
});
