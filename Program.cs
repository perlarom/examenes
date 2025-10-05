using System;
using System.Collections.Generic;
using System.Linq;

namespace SistemaCursos
{
    // Clase abstracta Persona
    public abstract class Persona
    {
        public Guid Id { get; private set; }
        public string Nombre { get; set; }
        public int Edad { get; set; }

        public Persona()
        {
            Id = Guid.NewGuid();
        }

        public abstract void MostrarInfo();
    }

    // Clase Estudiante
    public class Estudiante : Persona
    {
        public decimal Promedio { get; set; }

        public override void MostrarInfo()
        {
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine($"│ ID: {Id,-36} │");
            Console.WriteLine($"│ Nombre: {Nombre,-30} │ Edad: {Edad,2} │ Promedio: {Promedio,4:F2} │");
            Console.WriteLine("└────────────────────────────────────────────────────────────────────────┘");
            Console.ResetColor();
        }
    }

    // Clase Curso
    public class Curso
    {
        public string NombreCurso { get; set; }
        public List<Estudiante> ListaEstudiantes { get; private set; }

        public Curso(string nombre)
        {
            NombreCurso = nombre;
            ListaEstudiantes = new List<Estudiante>();
        }

        public void AgregarEstudiante(Estudiante estudiante)
        {
            ListaEstudiantes.Add(estudiante);
        }

        public void MostrarEstudiantes()
        {
            Console.ForegroundColor = ConsoleColor.Yellow;
            Console.WriteLine($"\n┌═════════ Estudiantes del curso: {NombreCurso} ═════════┐");
            Console.ResetColor();

            if (ListaEstudiantes.Count == 0)
            {
                Console.WriteLine("No hay estudiantes en el curso.");
                return;
            }

            foreach (var estudiante in ListaEstudiantes)
            {
                estudiante.MostrarInfo();
            }
        }

        public List<Estudiante> ObtenerMejoresEstudiantes(decimal promedioMinimo = 8m)
        {
            return ListaEstudiantes.Where(e => e.Promedio >= promedioMinimo).ToList();
        }

        public List<Estudiante> ObtenerEstudiantesReprobados(decimal promedioMinimo = 8m)
        {
            return ListaEstudiantes.Where(e => e.Promedio < promedioMinimo).ToList();
        }

        public decimal PromedioGrupo()
        {
            if (ListaEstudiantes.Count == 0)
                return 0;

            return ListaEstudiantes.Average(e => e.Promedio);
        }

        public void MostrarEstudiantesConPromedioMayorOIgual(decimal promedio)
        {
            var estudiantes = ListaEstudiantes.Where(e => e.Promedio >= promedio).ToList();

            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine($"\n┌════ Estudiantes con promedio >= {promedio:F2} ════┐");
            Console.ResetColor();

            foreach (var e in estudiantes)
            {
                e.MostrarInfo();
            }
        }
    }

    class Program
    {
        static void Main(string[] args)
        {
            Console.Title = "Sistema de Administración de Cursos";

            Curso curso = new Curso("AWP");

            Estudiante estudiante1 = new Estudiante { Nombre = "Perla", Edad = 22, Promedio = 9.5m };
            Estudiante estudiante2 = new Estudiante { Nombre = "Alexis", Edad = 21, Promedio = 7.8m };
            Estudiante estudiante3 = new Estudiante { Nombre = "Marco", Edad = 21, Promedio = 8.2m };

            curso.AgregarEstudiante(estudiante1);
            curso.AgregarEstudiante(estudiante2);
            curso.AgregarEstudiante(estudiante3);

            Console.Clear();
            curso.MostrarEstudiantes();

            var mejores = curso.ObtenerMejoresEstudiantes();
            Console.ForegroundColor = ConsoleColor.Magenta;
            Console.WriteLine("\n╔══ Mejores estudiantes (promedio >= 8) ══╗");
            Console.ResetColor();
            foreach (var e in mejores)
            {
                e.MostrarInfo();
            }

            var reprobados = curso.ObtenerEstudiantesReprobados();
            Console.ForegroundColor = ConsoleColor.Red;
            Console.WriteLine("\n╔══ Estudiantes reprobados (promedio < 8) ══╗");
            Console.ResetColor();
            foreach (var e in reprobados)
            {
                e.MostrarInfo();
            }

            decimal promedioGrupo = curso.PromedioGrupo();
            Console.ForegroundColor = ConsoleColor.Blue;
            Console.WriteLine($"\nPromedio del grupo: {promedioGrupo:F2}");
            Console.ResetColor();
            curso.MostrarEstudiantesConPromedioMayorOIgual(promedioGrupo);

            Console.ForegroundColor = ConsoleColor.Yellow;
            Console.WriteLine("\nPresiona cualquier tecla para salir...");
            Console.ResetColor();
            Console.ReadKey();
        }
    }
}
