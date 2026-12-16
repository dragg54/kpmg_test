import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "../configs/api"

const useCreate = (url, queryKey) =>{
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data) =>{
      const response = await api.post(url, data)
      return response.data
    },
    onSuccess: () =>{
      queryClient.invalidateQueries({queryKey})
    }
  })
}

export default useCreate