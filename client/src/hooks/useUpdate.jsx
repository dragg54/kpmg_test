import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "../configs/api"

const useUpdate = (url, queryKey) =>{
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async(data) =>{
      const enrichedUrl = `url/${data.id}`
      const response = await api.put(enrichedUrl, data)
      return response.data
    },
    onSuccess: (data) =>{
       queryClient.invalidateQueries({queryKey})
    }
  })
}

export default useUpdate