import { axiosClient } from "../axiosClient";
import type { Taste } from "../../@types/taste";

export const fetchTaste = (): Promise<Taste> =>
    axiosClient.get<Taste>('/users/me/taste').then((res) => res.data);

export const saveTaste = (taste: Taste): Promise<Taste> =>
    axiosClient.put<Taste>('/users/me/taste', taste).then((res) => res.data);
