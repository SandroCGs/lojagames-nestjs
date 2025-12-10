import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { Categoria } from '../entities/categoria.entity';
import { CategoriaService } from '../services/categoria.service';

@Controller('/categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  //findAll()
  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Categoria[]> {
    return this.categoriaService.findAll();
  }

  //findById(id: number)
  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
    return this.categoriaService.findById(id);
  }

  //findByIdComProduto(id: number]
  @Get('/pd/:id')
  @HttpCode(HttpStatus.OK)
  findByIdComProduto(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Categoria> {
    return this.categoriaService.findById(id);
  }

  //create(categoria: Categoria)
  @Post()
  @HttpCode(HttpStatus.CREATED) //201
  create(@Body() Categoria: Categoria): Promise<Categoria> {
    return this.categoriaService.create(Categoria);
  }

  //update(categoria: Categoria)
  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() categoria: Categoria): Promise<Categoria> {
    return this.categoriaService.update(categoria);
  }

  //delete(id: number)
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.delete(id);
  }

  //findAllByNomeCategoria(categoria: string)
  @Get('/nome/:nome')
  findAllByNomeCategoria(@Param('nome') nome: string) {
    return this.categoriaService.findAllByNomeCategoria(nome);
  }
}
