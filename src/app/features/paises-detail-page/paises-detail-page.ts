import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PaisesService } from '../../features/services/paises-service';

@Component({
  selector: 'paises-detail-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './paises-detail-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaisesDetailPage {

  private route = inject(ActivatedRoute);

  private paisesService = inject(PaisesService);

  countryName =
    this.route.snapshot.paramMap.get('name') ?? '';

  paisesResource = rxResource({
    stream: () =>
      this.paisesService.getPaisByName(this.countryName),
  });

}