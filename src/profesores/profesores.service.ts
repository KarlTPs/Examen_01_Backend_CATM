import { Injectable } from '@nestjs/common';
import { Profesor } from './models/profesor';
import { ProfesorDto } from './dto/profesor.dto';

@Injectable()
export class ProfesoresService {
    private profesores: Profesor[] = [];
    private idContador: number = 1;

    createProfesor(nuevoProfesor: ProfesorDto): Profesor {
        // Crear profesor
        const profesor: Profesor = {
            /*
            id: number;
            nombre: string;
            especialidad: string;
            correo: string;
            telefono: string;
            */
            id: this.idContador,
            nombre: nuevoProfesor.nombre,
            especialidad: nuevoProfesor.especialidad,
            correo: nuevoProfesor.correo,
            telefono: nuevoProfesor.telefono
        }

        //Agregar al final de un array
        this.profesores.push(profesor)

        this.idContador++;

        return profesor;
    }

    getAllProfesores(): Profesor[] {
        return this.profesores;
    }

    getProfesorById(id: number): Profesor {
        // const found = array1.find((element) => element > 10); 
        return this.profesores.find((profesor) => profesor.id == id)!;
    }

    updateProfesor(id: number, profesor: ProfesorDto): Profesor {
        const profesorUpdate = this.getProfesorById(id);
        if (profesorUpdate) {
            profesorUpdate.nombre = profesor.nombre,
            profesorUpdate.especialidad = profesor.especialidad,
            profesorUpdate.correo = profesor.correo,
            profesorUpdate.telefono = profesor.telefono
        }
        return profesorUpdate;
    }

    deleteProfesor(id: number): void {
        this.profesores = this.profesores.filter((producto) => producto.id != id); 
    }
}
