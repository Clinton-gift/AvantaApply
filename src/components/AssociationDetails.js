import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";

const protectionItems = [
  "Credit Life",
  "Member Death",
  "Child Death",
  "Parent Death",
  "Hospitalization Support",
];

export default function AssociationDetails() {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isSmallMobile = width < 480;

  return (
    <View style={styles.page}>
      <Text
        style={[
          styles.pageTitle,
          isMobile && styles.pageTitleMobile,
          isSmallMobile && styles.pageTitleSmallMobile,
        ]}
      >
        Create Protected Association Loan
      </Text>

      <Text style={[styles.pageSubtitle, isMobile && styles.pageSubtitleMobile]}>
        Register the association, enter the loan details, and attach the
        protection bundle before activating member coverage.
      </Text>

      <View style={[styles.tabsBar, isMobile && styles.tabsBarMobile]}>
        <TouchableOpacity
          style={[
            styles.tabItem,
            styles.activeTabItem,
            isMobile && styles.tabItemMobile,
          ]}
        >
          <Text style={[styles.tabText, styles.activeTabText]}>
            Association Details
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, isMobile && styles.tabItemMobile]}
        >
          <Text style={styles.tabText}>Loan Details</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, isMobile && styles.tabItemMobile]}
        >
          <Text style={styles.tabText}>Protection Bundle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, isMobile && styles.tabItemMobile]}
        >
          <Text style={styles.tabText}>Review & Activate</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.contentRow, isMobile && styles.contentRowMobile]}>
        <View style={[styles.leftCard, isMobile && styles.leftCardMobile]}>
          <Text style={styles.sectionTitle}>Association Details</Text>
          <View style={styles.sectionDivider} />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Association Name</Text>
            <TextInput
              style={styles.input}
              value="Union des Femmes Solidaires"
              placeholder="Enter association name"
              placeholderTextColor="#98A0B3"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Partner Institution</Text>
            <TextInput
              style={styles.input}
              value="Renaprov Finance Cameroon"
              placeholder="Select partner institution"
              placeholderTextColor="#98A0B3"
            />
          </View>

          <View style={[styles.row, isMobile && styles.rowMobile]}>
            <View
              style={[
                styles.formGroup,
                !isMobile && styles.flexLarge,
                isMobile && styles.mobileFullWidth,
              ]}
            >
              <Text style={styles.label}>Association Reference</Text>
              <TextInput
                style={styles.input}
                value="UFS-YDE-2026-014"
                placeholder="Reference"
                placeholderTextColor="#98A0B3"
              />
            </View>

            <View
              style={[
                styles.formGroup,
                !isMobile && styles.flexSmall,
                isMobile && styles.mobileFullWidth,
              ]}
            >
              <Text style={styles.label}>Covered Members</Text>
              <TextInput
                style={styles.input}
                value="120"
                placeholder="0"
                placeholderTextColor="#98A0B3"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Primary Contact Name</Text>
            <TextInput
              style={styles.input}
              value="Mme Solange Ndzié"
              placeholder="Enter primary contact name"
              placeholderTextColor="#98A0B3"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Primary Contact Phone</Text>
            <TextInput
              style={styles.input}
              value="+237 6 77 45 98 21"
              placeholder="Enter phone number"
              placeholderTextColor="#98A0B3"
            />
          </View>

          <Text style={[styles.sectionTitle, styles.loanSectionTitle]}>
            Loan Details
          </Text>
          <View style={styles.sectionDivider} />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Loan Amount (FCFA)</Text>
            <View style={styles.inputWithSuffix}>
              <TextInput
                style={styles.inputFlex}
                value="25,000,000"
                placeholder="Enter loan amount"
                placeholderTextColor="#98A0B3"
              />
              <View style={styles.suffixBox}>
                <Text style={styles.suffixText}>FCFA</Text>
              </View>
            </View>
          </View>

          <View style={[styles.row, isMobile && styles.rowMobile]}>
            <View
              style={[
                styles.formGroup,
                !isMobile && styles.half,
                isMobile && styles.mobileFullWidth,
              ]}
            >
              <Text style={styles.label}>Loan Term</Text>
              <TextInput
                style={styles.input}
                value="12 months"
                placeholder="Loan term"
                placeholderTextColor="#98A0B3"
              />
            </View>

            <View
              style={[
                styles.formGroup,
                !isMobile && styles.half,
                isMobile && styles.mobileFullWidth,
              ]}
            >
              <Text style={styles.label}>Repayment Frequency</Text>
              <TextInput
                style={styles.input}
                value="Monthly"
                placeholder="Frequency"
                placeholderTextColor="#98A0B3"
              />
            </View>
          </View>

          <View style={[styles.row, isMobile && styles.rowMobile]}>
            <View
              style={[
                styles.formGroup,
                !isMobile && styles.half,
                isMobile && styles.mobileFullWidth,
              ]}
            >
              <Text style={styles.label}>Disbursement Date</Text>
              <TextInput
                style={styles.input}
                value="15 Mar 2026"
                placeholder="Select date"
                placeholderTextColor="#98A0B3"
              />
            </View>

            <View
              style={[
                styles.formGroup,
                !isMobile && styles.half,
                isMobile && styles.mobileFullWidth,
              ]}
            >
              <Text style={styles.label}>Monthly Repayment</Text>
              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputFlex}
                  value="2,083,333"
                  placeholder="Monthly repayment"
                  placeholderTextColor="#98A0B3"
                />
                <View style={styles.suffixBox}>
                  <Text style={styles.suffixText}>FCFA</Text>
                </View>
              </View>
            </View>
          </View>

          <View
            style={[
              styles.formGroup,
              styles.referenceBox,
              isMobile && styles.referenceBoxMobile,
            ]}
          >
            <Text style={styles.label}>Loan Reference</Text>
            <TextInput
              style={styles.input}
              value="LN-RFC-2026-0038"
              placeholder="Loan reference"
              placeholderTextColor="#98A0B3"
            />
          </View>

          <View style={styles.bundleCard}>
            <View style={styles.bundleHeaderRow}>
              <Text style={styles.bundleTitle}>Protection Bundle</Text>
              <Text style={styles.bundleSubtitle}>
                Association Loan Protection Bundle
              </Text>
            </View>

            <View style={styles.bundleDivider} />

            <View style={styles.tagsRow}>
              {protectionItems.map((item) => (
                <View key={item} style={styles.tag}>
                  <View style={styles.tagDot} />
                  <Text style={styles.tagText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          <View
            style={[
              styles.bottomActions,
              isMobile && styles.bottomActionsMobile,
            ]}
          >
            <TouchableOpacity
              style={[
                styles.saveDraftButton,
                isMobile && styles.fullWidthButton,
              ]}
            >
              <Text style={styles.saveDraftText}>Save Draft</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.reviewButton,
                isMobile && styles.fullWidthButton,
              ]}
            >
              <Text style={styles.reviewButtonText}>
                Review & Activate Protection
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.rightCard, isMobile && styles.rightCardMobile]}>
          <Text style={styles.summaryTitle}>Loan Protection Summary</Text>
          <View style={styles.sectionDivider} />

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Association</Text>
            <Text style={styles.summaryValue}>Union des Femmes Solidaires</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Partner Institution</Text>
            <Text style={styles.summaryValue}>Renaprov Finance Cameroon</Text>
          </View>

          <View style={styles.summaryItemRow}>
            <Text style={styles.summaryLabel}>Covered Members</Text>
            <Text style={styles.summaryValueStrong}>120</Text>
          </View>

          <View style={styles.summaryItemRow}>
            <Text style={styles.summaryLabel}>Loan Amount</Text>
            <Text style={styles.summaryValueStrong}>25,000,000 FCFA</Text>
          </View>

          <View style={styles.summaryItemRow}>
            <Text style={styles.summaryLabel}>Loan Term</Text>
            <Text style={styles.summaryValueStrong}>12 months</Text>
          </View>

          <View style={styles.summaryItemRow}>
            <Text style={[styles.summaryLabel, styles.highlightLabel]}>
              Monthly Repayment
            </Text>
            <Text style={styles.summaryValueStrong}>2,083,333 FCFA</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Protection Bundle</Text>
            <Text style={styles.summaryValue}>
              Association Loan Protection Bundle
            </Text>
          </View>

          <Text style={styles.includesTitle}>Includes</Text>

          <View style={styles.includesList}>
            <Text style={styles.includesItem}>• Credit Life Protection</Text>
            <Text style={styles.includesItem}>• Member Death Benefit</Text>
            <Text style={styles.includesItem}>• Child Death Benefit</Text>
            <Text style={styles.includesItem}>• Parent Death Benefit</Text>
            <Text style={styles.includesItem}>• Hospitalization Support</Text>
          </View>

          <View style={styles.premiumBox}>
            <Text style={styles.premiumLabel}>Estimated Premium</Text>
            <Text style={styles.premiumValue}>600,000 FCFA</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F3F4FA",
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#222B3A",
    textAlign: "center",
    marginBottom: 10,
  },

  pageTitleMobile: {
    fontSize: 24,
    lineHeight: 32,
  },

  pageTitleSmallMobile: {
    fontSize: 20,
    lineHeight: 28,
  },

  pageSubtitle: {
    maxWidth: 900,
    textAlign: "center",
    fontSize: 13,
    lineHeight: 20,
    color: "#6E7787",
    marginBottom: 22,
  },

  pageSubtitleMobile: {
    fontSize: 14,
    lineHeight: 22,
    paddingHorizontal: 10,
    marginBottom: 18,
  },

  tabsBar: {
    width: "100%",
    maxWidth: 860,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E3E7F0",
  },

  tabsBarMobile: {
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 6,
    gap: 8,
  },

  tabItem: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  tabItemMobile: {
    flexBasis: "48%",
    flexGrow: 0,
    minHeight: 40,
    paddingHorizontal: 8,
  },

  activeTabItem: {
    backgroundColor: "#E8E3FA",
  },

  tabText: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
    textAlign: "center",
  },

  activeTabText: {
    color: "#4E46B4",
    fontWeight: "700",
  },

  contentRow: {
    width: "100%",
    maxWidth: 1280,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
  },

  contentRowMobile: {
    flexDirection: "column",
  },

  leftCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E3E7F0",
    padding: 22,
  },

  leftCardMobile: {
    width: "100%",
    padding: 16,
  },

  rightCard: {
    width: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E3E7F0",
    padding: 20,
  },

  rightCardMobile: {
    width: "100%",
    padding: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#31477C",
    marginBottom: 10,
  },

  loanSectionTitle: {
    marginTop: 10,
  },

  sectionDivider: {
    height: 1,
    backgroundColor: "#E5E9F2",
    marginBottom: 18,
  },

  formGroup: {
    marginBottom: 14,
    width: "100%",
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#3D5488",
    marginBottom: 8,
  },

  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#D8DFEC",
    borderRadius: 10,
    backgroundColor: "#F9FAFC",
    paddingHorizontal: 14,
    fontSize: 13,
    color: "#2B3342",
  },

  row: {
    flexDirection: "row",
    gap: 14,
  },

  rowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: 12,
  },

  mobileFullWidth: {
    flex: undefined,
    width: "100%",
  },

  flexLarge: {
    flex: 1.2,
  },

  flexSmall: {
    flex: 0.5,
  },

  half: {
    flex: 1,
  },

  inputWithSuffix: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D8DFEC",
    borderRadius: 10,
    backgroundColor: "#F9FAFC",
    overflow: "hidden",
  },

  inputFlex: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 14,
    fontSize: 13,
    color: "#2B3342",
  },

  suffixBox: {
    height: 28,
    minWidth: 52,
    borderRadius: 8,
    backgroundColor: "#EEF1F6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    paddingHorizontal: 10,
  },

  suffixText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6E7787",
  },

  referenceBox: {
    maxWidth: 480,
  },

  referenceBoxMobile: {
    maxWidth: "100%",
  },

  bundleCard: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#D8DFEC",
    borderRadius: 14,
    backgroundColor: "#F9FAFC",
    padding: 14,
  },

  bundleHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },

  bundleTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#5A50D6",
  },

  bundleSubtitle: {
    fontSize: 13,
    color: "#4E46B4",
  },

  bundleDivider: {
    height: 1,
    backgroundColor: "#E5E9F2",
    marginBottom: 12,
  },

  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEAFE",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  tagDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: "#6A56E8",
    marginRight: 8,
  },

  tagText: {
    fontSize: 13,
    color: "#4E46B4",
    fontWeight: "600",
  },

  bottomActions: {
    marginTop: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },

  bottomActionsMobile: {
    flexDirection: "column",
    alignItems: "stretch",
  },

  saveDraftButton: {
    minWidth: 146,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D8DFEC",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  saveDraftText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#31477C",
  },

  reviewButton: {
    minWidth: 250,
    height: 46,
    borderRadius: 10,
    backgroundColor: "#6254E8",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  reviewButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
  },

  fullWidthButton: {
    width: "100%",
    minWidth: 0,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#31477C",
    marginBottom: 10,
  },

  summaryItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E9EDF5",
  },

  summaryItemRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E9EDF5",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  summaryLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6B7280",
    marginBottom: 4,
  },

  summaryValue: {
    fontSize: 13,
    color: "#2B3342",
    lineHeight: 19,
  },

  summaryValueStrong: {
    fontSize: 13,
    color: "#2B3342",
    fontWeight: "700",
  },

  highlightLabel: {
    color: "#4E46B4",
  },

  includesTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#31477C",
    marginTop: 16,
    marginBottom: 10,
  },

  includesList: {
    marginBottom: 16,
    gap: 10,
  },

  includesItem: {
    fontSize: 13,
    color: "#2B3342",
    lineHeight: 18,
  },

  premiumBox: {
    borderWidth: 1,
    borderColor: "#A8E7C1",
    backgroundColor: "#ECFBF2",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  premiumLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#056B4D",
    flex: 1,
  },

  premiumValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#056B4D",
  },
});