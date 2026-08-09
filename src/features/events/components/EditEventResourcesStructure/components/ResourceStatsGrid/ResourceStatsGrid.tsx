import React from "react";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import styles from "./ResourceStatsGrid.module.scss";

interface ResourceStatsGridProps {
  children: React.ReactNode;
}

const ResourceStatsGrid: React.FC<ResourceStatsGridProps> = ({ children }) => (
  <SectionGrid className={styles.statsGrid} gap="sm" fullHeight={false}>
    {React.Children.map(children, (child, index) => (
      <SectionGridItem key={index}>{child}</SectionGridItem>
    ))}
  </SectionGrid>
);

export default ResourceStatsGrid;