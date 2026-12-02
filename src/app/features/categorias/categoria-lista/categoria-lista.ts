import { Component, OnInit, signal, computed } from '@angular/core';
import { CategoriaForm } from '../categoria-form/categoria-form';
import { Categoria } from '../../../models/categoria.model';
import { CategoriaService } from '../../../core/services/categoria.service';

@Component({
  imports: [CategoriaForm],
  selector: 'app-categoria-lista',
  styleUrl: './categoria-lista.css',
  templateUrl: './categoria-lista.html',
})
export class CategoriaLista implements OnInit {
  categorias = signal<Categoria[]>([]);
  erro = '';
  carregado = false;
  filtroTipo = signal<'TODOS' | 'RECEITA' | 'DESPESA'>('TODOS');
  categoriaSelecionada: Categoria | null = null;

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit(): void { this.carregarCategorias(); }

  carregarCategorias(): void {
    this.carregado = true;
    this.erro = '';
    this.categoriaService.listar().subscribe({
      next: dados => { this.categorias.set(dados); this.carregado = false; },
      error: () => { this.carregado = false; this.erro = 'Falha ao carregar categorias'; }
    });
  }

  editar(categoria: Categoria): void { this.categoriaSelecionada = { ...categoria }; }
  aoSalvar(): void { this.categoriaSelecionada = null; this.carregarCategorias(); }
  aoCancelar(): void { this.categoriaSelecionada = null; }

  alterarSituacao(categoria: Categoria): void {
    const ativa = !categoria.ativa;
    if (!confirm('Confirma a alteração da situação?')) return;
    this.categoriaService.alterarSituacao(categoria.id, ativa).subscribe({
      next: atualizado => this.categorias.update(lista => lista.map(item => item.id === atualizado.id ? atualizado : item)),
      error: () => this.erro = 'Não foi possível atualizar a situação.'
    });
  }

  categoriasFiltradas = computed(() => {
    const tipo = this.filtroTipo();
    return tipo === 'TODOS' ? this.categorias() : this.categorias().filter(categoria => categoria.tipo === tipo);
  });

  alterarFiltro(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.filtroTipo.set(select.value as 'TODOS' | 'RECEITA' | 'DESPESA');
  }
}
