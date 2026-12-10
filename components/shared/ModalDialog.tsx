"use client";

import React, { useEffect, useRef } from "react";

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  /** Alinha o modal em baixo (bottom sheet) em mobile e ao centro a partir de sm */
  alignBottomOnMobile?: boolean;
  /** Alinha o modal no topo (ex.: paleta de pesquisa) */
  alignTop?: boolean;
  /** Classes aplicadas diretamente ao painel <dialog> */
  panelClassName?: string;
  /** Classes aplicadas ao ::backdrop */
  backdropClassName?: string;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDialogElement>) => void;
  children: React.ReactNode;
}

/**
 * Wrapper acessível baseado no elemento nativo <dialog> (showModal).
 * Fornece top-layer nativo, página inert, focus trap, fecho via Esc/Back e light-dismiss.
 */
export function ModalDialog({
  isOpen,
  onClose,
  ariaLabel,
  ariaLabelledBy,
  alignBottomOnMobile = false,
  alignTop = false,
  panelClassName = "",
  backdropClassName = "backdrop:bg-slate-950/75 backdrop:backdrop-blur-xs",
  onKeyDown,
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      return () => {
        if (dialog.open) {
          dialog.close();
        }
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  let alignmentClass = "m-auto";
  if (alignTop) {
    alignmentClass = "mx-auto mt-14 sm:mt-20 mb-auto";
  } else if (alignBottomOnMobile) {
    alignmentClass = "mx-auto mt-auto mb-0 sm:my-auto";
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        pressedOutsideRef.current = dialog ? isOutsideDialog(e, dialog) : false;
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (pressedOutsideRef.current && dialog && isOutsideDialog(e, dialog)) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className={`${alignmentClass} p-0 bg-transparent border-0 max-w-none max-h-none overflow-visible focus:outline-none ${backdropClassName} ${panelClassName}`}
    >
      {children}
    </dialog>
  );
}
