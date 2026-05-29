import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaisesService } from '../../features/services/paises-service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHero {
  private paisService = inject(PaisesService);

  paisesResource = rxResource({
    stream: () => this.paisService.getPaises(),
  });
}
