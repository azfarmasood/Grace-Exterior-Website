interface SubMenuItem {
    text: string;
    href: string;
  }
  
  export interface MenuItem {
    text: string;
    href: string;
    isDropdown?: boolean;
    dropItems?: SubMenuItem[];
  }