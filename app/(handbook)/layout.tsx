import type { ReactNode } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { CircleLogo } from '@/components/circle-logo';
import { LucernaLogo } from '@/components/lucerna-logo';
import { source } from '@/lib/source';
import { circles, getArt } from '@/lib/warren';

const circleIds = new Set(circles.map((circle) => circle.id));

function addPageLogos(nodes: PageTree.Node[]): PageTree.Node[] {
  return nodes.map((node) => {
    if (node.type === 'folder') {
      return { ...node, children: addPageLogos(node.children) };
    }
    if (node.type === 'page') {
      if (/^\/lucerna\/?$/.test(node.url)) {
        return { ...node, icon: <LucernaLogo size={18} /> };
      }
      const match = node.url.match(/^\/circles\/([^/]+)\/?$/);
      if (match && circleIds.has(match[1])) {
        return { ...node, icon: <CircleLogo id={match[1]} size={18} /> };
      }
    }
    return node;
  });
}

export default function HandbookLayout({ children }: { children: ReactNode }) {
  const pageTree = source.getPageTree();
  const tree = { ...pageTree, children: addPageLogos(pageTree.children) };

  return (
    <DocsLayout
      tree={tree}
      nav={{
        title: (
          <>
            <img className="warren-mark" src={getArt('brand/mark').src} alt="" width={28} height={28} />
            <span className="warren-wordmark">Arcane Warren</span>
          </>
        ),
        url: '/',
      }}
      themeSwitch={{ enabled: false }}
    >
      {children}
    </DocsLayout>
  );
}
