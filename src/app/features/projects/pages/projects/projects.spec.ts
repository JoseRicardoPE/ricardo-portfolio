import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

import { Projects } from './projects';
import { ProjectService } from '../../services/project.service';

describe('Projects', () => {
  const projectServiceMock = {
    getProjects: vi.fn(),
  };

  beforeEach(() => {
    projectServiceMock.getProjects.mockReset();
    projectServiceMock.getProjects.mockReturnValue(of({ data: [] }));

    TestBed.configureTestingModule({
      providers: [
        {
          provide: ProjectService,
          useValue: projectServiceMock,
        },
      ],
    });

    TestBed.overrideComponent(Projects, {
      set: {
        template: '',
        imports: [],
      },
    });
  });

  it('should set empty status when API returns no projects', () => {
    const fixture = TestBed.createComponent(Projects);
    const component = fixture.componentInstance;

    expect(projectServiceMock.getProjects).toHaveBeenCalledOnce();
    expect(component.projects()).toEqual([]);
    expect(component.status()).toBe('empty');
  });

  it('should set error status when API request fails', () => {
    projectServiceMock.getProjects.mockReturnValue(
      throwError(() => new Error('API request failed')),
    );

    const fixture = TestBed.createComponent(Projects);
    const component = fixture.componentInstance;

    expect(projectServiceMock.getProjects).toHaveBeenCalledOnce();
    expect(component.projects()).toEqual([]);
    expect(component.status()).toBe('error');
  });
});
