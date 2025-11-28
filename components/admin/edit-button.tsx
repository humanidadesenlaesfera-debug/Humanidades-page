// components/admin/edit-button.tsx
"use client";
import React from "react";
import { useAdmin } from "./admin-provider";

export default function EditButtonPanel() {
  const { isAdmin, openEditorFor, closeEditor, editorOpenFor } = useAdmin();

  if (!isAdmin) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          right: 18,
          bottom: 18,
          zIndex: 9998,
          display: "flex",
          gap: 8,
          flexDirection: "column",
        }}
      >
        <button onClick={() => openEditorFor("participation")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar Participación
        </button>

        <button onClick={() => openEditorFor("research")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar Research
        </button>

        <button onClick={() => openEditorFor("literatura")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar Literatura
        </button>

        <button onClick={() => openEditorFor("ciencia")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar Ciencia
        </button>

        <button onClick={() => openEditorFor("esferaPublica")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar Esfera Pública
        </button>

        <button onClick={() => openEditorFor("about")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar About
        </button>

        <button onClick={() => openEditorFor("footer")} style={{ padding: "8px 10px", borderRadius: 8 }}>
          Editar Footer
        </button>

        <button onClick={() => closeEditor()} style={{ padding: "6px 10px", borderRadius: 8 }}>
          Cerrar editor
        </button>
      </div>

      {/* Sidebar/modal area will be rendered by AdminEditorSidebar component (see abajo) */}
    </>
  );
}
