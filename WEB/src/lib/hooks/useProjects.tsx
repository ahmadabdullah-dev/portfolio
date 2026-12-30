import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import agent from "../api/agent";
import type {
  AddProjectDto,
  ProjectDto,
  ProjectQueryParams,
  UpdateProjectDto,
} from "../types/project";
import type { PaginatedList } from "../types/common";

export const useAddProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (creds: AddProjectDto) => {
      const response = await agent.post<string>("/Projects/add", creds, {
        headers: { "Content-Type": "multipart/form-data" },
        formSerializer: { indexes: null },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};

export function useGetAllProjects(params: ProjectQueryParams) {
  return useQuery({
    queryKey: ["projects", params],
    queryFn: async () => {
      const response = await agent.get<PaginatedList<ProjectDto>>(
        "/Projects/get-all",
        { params },
      );
      return response.data;
    },
    retry: false,
  });
}

export function useGetProjectById(id: string) {
  return useQuery({
    queryKey: ["project", "id", id],
    queryFn: async () =>
      agent
        .get<ProjectDto>(`/Projects/get-by-id/${encodeURIComponent(id)}`)
        .then((res) => res.data),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
    retry: false,
  });
}

export function useGetProjectBySlug(slug: string) {
  return useQuery({
    queryKey: ["project", slug],
    queryFn: async () =>
      agent
        .get<ProjectDto>(`/Projects/get-by-slug/${encodeURIComponent(slug)}`)
        .then((res) => res.data),
    staleTime: 5 * 60 * 1000,
    enabled: !!slug,
    retry: false,
  });
}

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dto: UpdateProjectDto) => {
      const response = await agent.put<string>("/Projects/update", dto, {
        headers: { "Content-Type": "multipart/form-data" },
        formSerializer: { indexes: null },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["project"] });
    },
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await agent.delete<string>(
        `/Projects/delete/${encodeURIComponent(id)}`,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["project"] });
    },
  });
};
