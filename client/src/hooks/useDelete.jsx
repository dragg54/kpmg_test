import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "../configs/api"

const useDelete = (url, queryKey) =>{
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async(id) =>{
      const enrichedUrl = `url/${id}`
      const response = await api.delete(enrichedUrl)
      return response.data
    },
    onSuccess: (data) =>{
       queryClient.invalidateQueries({queryKey})
    }
  })
}

export default useDelete