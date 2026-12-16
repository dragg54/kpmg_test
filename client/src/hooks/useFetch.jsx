import { useQuery } from "@tanstack/react-query"
import api from "../configs/api"

const useFetch = (queryKey, url, params={}, options={}) =>{
  return useQuery({
    queryKey: [...queryKey, params],
    queryFn: async() =>{
      const resp = await api.get(url, { params })
      return resp.data
    },
    ...options
  })
}

export default useFetch