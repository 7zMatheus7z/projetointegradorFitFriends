import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { PessoasModule } from './modules/pessoas/pessoas.module.js';
import { UsuarioModule } from './modules/usuarios/usuario.module.js';
import { TimelineModule } from './modules/timeline/timeline.module.js';
import { TreinoModule } from './modules/treinos/treinos.module.js';
import { ParceirosModule } from './modules/parceiros/parceiros.module.js';
import { EsportesModule } from './module_esportes/esportes.module.js';
import { ReceitasModule } from './modules/receitas/receitas.module.js';

@Module({
  imports: [
    DatabaseModule,
    PessoasModule,
    UsuarioModule,
    TimelineModule,
    TreinoModule,
    ParceirosModule,
    EsportesModule,
    ReceitasModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
