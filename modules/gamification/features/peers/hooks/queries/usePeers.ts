"use client";

import { useQuery } from "@tanstack/react-query";
import { peersService } from "../../services/peers.service";
import { peersKeys } from "../peers.keys";

/** Teman sekelas dari backend; polling 5 menit. */
export function usePeers() {
  return useQuery({
    queryKey: peersKeys.all,
    queryFn: peersService.getPeers,
    staleTime: 5 * 60_000,
    retry: 0,
  });
}
