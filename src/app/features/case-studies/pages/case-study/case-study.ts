import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CaseStudyService } from '../../services/case-study.service';
import { CasesStudy as CaseStudyModel } from '../../models/case-study.model';
import { LoadStatus } from '../../../../shared/models/load-status.model';
import { Hero } from '../../../../design-system/hero/hero';
import { ButtonLink } from '../../../../design-system/button-link/button-link';
import { Tag } from '../../../../design-system/tag/tag';
import { AppLanguageService } from '../../../../core/services/app-language.service';
import { ProjectOverview } from '../../components/project-overview/project-overview';
import { SeoService } from '../../../../core/services/seo.service';

type CaseStudyState =
  | { status: 'loading'; data: null }
  | { status: 'not-found'; data: null}
  | { status: 'error'; data: null }
  | { status: 'success'; data: CaseStudyModel };

@Component({
  selector: 'app-case-study',
  imports: [Hero, ButtonLink, TranslatePipe, Tag, ProjectOverview],
  templateUrl: './case-study.html',
  styleUrl: './case-study.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudy {
  private readonly route = inject(ActivatedRoute);
  private readonly caseStudyService = inject(CaseStudyService);
  private readonly languageService = inject(AppLanguageService);
  private readonly seoService = inject(SeoService);

  readonly language = this.languageService.language;

  readonly state = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('slug')),
      switchMap((slug) => {
        if (!slug) {
          return of<CaseStudyState>({
            status: 'error',
            data: null,
          });
        }

        return this.caseStudyService.getCasesStudyBySlug(slug).pipe(
          map(({ data }): CaseStudyState => ({
            status: 'success',
            data,
          })),
          startWith<CaseStudyState>({
            status: 'loading',
            data: null,
          }),
          catchError((error: unknown) => of<CaseStudyState>({
            status: error instanceof HttpErrorResponse && error.status === 404 ? 'not-found' : 'error',
            data: null,
          })),
        );
      }),
    ),
    {
      initialValue: {
        status: 'loading',
        data: null,
      } as CaseStudyState,
    },
  );

  constructor() {
    effect(() => {
      const currentState = this.state();
      const language = this.language();

      if (currentState.status === 'loading') {
        this.seoService.updateMetadata(
          'seo.caseStudy.title',
          'seo.caseStudy.description',
        );
        return;
      }

      if (currentState.status === 'not-found') {
        const title = language === 'es' ? 'Proyecto no encontrado | Ricardo Pacheco' : 'Project not found | Ricardo Pacheco';
        const description = language === 'es' ? 'No se encontró información del proyecto solicitado.' : ' The requested project information could not be found.';

        this.seoService.updateCustomMetadata(title, description);
        this.seoService.updateRobots(false);
        this.seoService.removeCanonicalUrl();
        return;
      }

      if (currentState.status === 'error') {
        const title = language === 'es' ? 'Proyecto no disponible | Ricardo Pacheco' : 'Project not available | Ricardo Pacheco';
        const description = language === 'es' ? 'No fue posible cargar la información del proyecto solicitado.' : 'The requested project information could not be loaded.';

        this.seoService.updateCustomMetadata(title, description);
        this.seoService.updateRobots(false);
        this.seoService.removeCanonicalUrl();
        return;
      }

      if (currentState.status !== 'success') return;

      const caseStudy = currentState.data.project;
      
      this.seoService.updateCustomMetadata(
        `${caseStudy.title} | Ricardo Pacheco`,
        caseStudy.shortDescription[language],
      );

      this.seoService.updateRobots(true);
    });
  }
}
