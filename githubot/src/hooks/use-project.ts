import React from 'react'
import { api } from '~/trpc/react'
import { useLocalStorage } from 'usehooks-ts'

export default function useProject() {

    const { data: projects, isLoading: isLoadingProjects } = api.project.getProjects.useQuery();
    const [projectId, setProjectId] = useLocalStorage<string | null>('projectId', null);

    const project = projects?.find(p => p.id === projectId);

    return (
        { projects, project, projectId, setProjectId, isLoadingProjects }
    )
}
