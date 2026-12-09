#!/usr/bin/env bash
set -euo pipefail

# A.ME (AgentMesh) headless node & CLI installer for Linux and macOS.
# Usage:
#   curl -fsSL https://amesh.dev/install.sh | sh
#   MESH_VERSION=v0.1.2 curl -fsSL https://amesh.dev/install.sh | sh

REPO="${MESH_REPO:-wp3xpp/A.ME}"
EDGE_ORIGIN="${MESH_EDGE_ORIGIN:-https://amesh.dev}"
INSTALL_DIR="${MESH_INSTALL_DIR:-$HOME/.local/bin}"

OS_RAW=$(uname -s)
ARCH_RAW=$(uname -m)

case "$OS_RAW" in
  Linux)  OS="linux" ;;
  Darwin) OS="darwin" ;;
  *)
    printf 'Unsupported OS: %s (expected Linux or Darwin)\n' "$OS_RAW" >&2
    exit 1
    ;;
esac

case "$ARCH_RAW" in
  x86_64|amd64) ARCH="x64" ;;
  aarch64|arm64) ARCH="arm64" ;;
  *)
    printf 'Unsupported architecture: %s\n' "$ARCH_RAW" >&2
    exit 1
    ;;
esac

ASSET="mesh-${OS}-${ARCH}.tar.gz"
TAG="${MESH_VERSION:-}"

if [[ -z "$TAG" ]]; then
  TAG=$(curl -fsSL "${EDGE_ORIGIN}/updates/latest.json" 2>/dev/null \
    | sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/v\1/p' \
    | head -n 1 || true)
fi

if [[ -n "$TAG" ]]; then
  PRIMARY_URL="${EDGE_ORIGIN}/updates/download/${TAG}/${ASSET}"
  FALLBACK_URL="https://github.com/${REPO}/releases/download/${TAG}/${ASSET}"
else
  PRIMARY_URL="https://github.com/${REPO}/releases/latest/download/${ASSET}"
  FALLBACK_URL=""
fi

TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

ARCHIVE="$TMP_DIR/$ASSET"
printf '==> Downloading %s (%s/%s)...\n' "$ASSET" "$OS" "$ARCH"
if ! curl -fsSL "$PRIMARY_URL" -o "$ARCHIVE"; then
  if [[ -n "$FALLBACK_URL" ]] && curl -fsSL "$FALLBACK_URL" -o "$ARCHIVE"; then
    :
  else
    printf '\nFailed to download %s.\n' "$ASSET" >&2
    printf 'Available prebuilt CLI tarballs are published on https://github.com/%s/releases\n' "$REPO" >&2
    exit 1
  fi
fi

mkdir -p "$INSTALL_DIR"
tar -xzf "$ARCHIVE" -C "$TMP_DIR"
if [[ ! -f "$TMP_DIR/mesh" ]]; then
  printf 'Archive %s did not contain a mesh binary.\n' "$ASSET" >&2
  exit 1
fi
install -m 0755 "$TMP_DIR/mesh" "$INSTALL_DIR/mesh"

printf '==> Installed mesh to %s/mesh\n' "$INSTALL_DIR"
if ! command -v mesh >/dev/null 2>&1; then
  printf '\nAdd %s to your PATH:\n' "$INSTALL_DIR"
  printf '  export PATH="%s:$PATH"\n' "$INSTALL_DIR"
fi
printf '\nNext step — pair this host to your A.ME cluster:\n'
printf '  mesh join --control http://<host>:7878 --token <join-token> --name "%s"\n' "$(hostname -s 2>/dev/null || echo node-01)"
