import { useQueryClient } from '@tanstack/react-query'
import React from 'react'

export default function useRefetch() {

    const queryClient = useQueryClient();

    return async () => {
        await queryClient.refetchQueries({
            type: 'active'
        })
    }

}
