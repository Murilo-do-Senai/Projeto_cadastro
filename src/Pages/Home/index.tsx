import { Container } from "../../Componentes/Container";
import { MainForms } from "../../MainForm";
import { ListarCurso,type Curso } from "../../ListarCurso";
import { useState,useEffect } from "react";

export function Home(){

    const[cursos,setCursos] = useState<Curso[]>(()=>{
        const cursoSalvo = localStorage.getItem('cursoLocalStorage');

        if (cursoSalvo){
            return JSON.parse(cursoSalvo);
        }
        return[];
    });

    const[cursoEmEdicao,setCursoEmEdicao] = useState<Curso | null>(null);
    useEffect(()=>{
        localStorage.setItem('cursoLocalStorage',JSON.stringify(cursos))
    },[cursos]);

    const adicionarCurso = (cursoNovo: Curso)=>{
        setCursos((cursoAtuais)=> {
            const maiorIdAtual = cursoAtuais.length>0?Math.max(...cursoAtuais.map(curso=>Number(curso.id))):0;
            const cursoFinal = {...cursoNovo,id:String(maiorIdAtual +1)};
            return[...cursoAtuais,cursoFinal];      
    })

    const excluirCurso = (id:string)=>{
        const cursoAtualizado = cursos.filter((Curso)=>String(Curso.id)!==String(id));
        setCursos(cursoAtualizado);
    }

    const editarCurso = (curso:Curso)=>{
        setCursoEmEdicao(curso);
    }

    const atualizarCurso = (cursoAtualizado:Curso) =>{
        const cursoAtualizados = cursos.map((curso)=>String(curso.id)==String(cursoAtualizado.id)?cursoAtualizado:curso);
        setCursos(cursoAtualizados);
        setCursoEmEdicao(null);
    }

    


    return (
        <>
        <Container>
           <MainForms
           aoAdicionar={adicionarCurso}
           aoAtualizar={atualizarCurso}
           cursoEmEdicao={cursoEmEdicao}/>
            
           <ListarCurso
            cursos={cursos}
            aoEditar={editarCurso}
            aoExcluir={excluirCurso}
           />
        </Container>
        </>
    )
}}