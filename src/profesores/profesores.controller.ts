import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProfesoresService } from './profesores.service';
import { Profesor } from './models/profesor';
import { ProfesorDto } from './dto/profesor.dto';

@Controller('profesores')
export class ProfesoresController {
        constructor(private productoService: ProfesoresService) {
    
    }

    @Get()
    getAll(): Profesor[] {
        return this.productoService.getAllProfesores();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Profesor {
        return this.productoService.getProfesorById(id);
    }

    @Post()
    create(@Body() nuevoProfesor: ProfesorDto): Profesor {
        return this.productoService.createProfesor(nuevoProfesor);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() profesorActualizado: ProfesorDto): Profesor {
        return this.productoService.updateProfesor(id, profesorActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.productoService.deleteProfesor(id);
    }
}
