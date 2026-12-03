import React, {useEffect, useState} from "react";
import {Checkbox, Col, InputNumber, Row, Select, Space, Switch} from 'antd';
import {getNumCols} from "../CommonStepUtils";

const {Option} = Select;

export default function GroupFilterParams(props) {

    const numCols = getNumCols(props.commonResult.headers)
    const [useDefaultCol, setUseDefaultCol] = useState()
    const groups = Object.values(props.experimentDetails || {})
        .map(a => a.group)
        .reduce((a, v) => (v !== null && v !== undefined && a.indexOf(v) === -1) ? a.concat(v) : a, [])

    useEffect(() => {
        if (!props.params) {
            props.setParams({filterInGroup: 'one_group', minNrValid: 1, zeroIsInvalid: true})
            setUseDefaultCol(true)
        } else {
            if (useDefaultCol === undefined) {
                setUseDefaultCol(props.params.field ? false : true)
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props, useDefaultCol])

    function changeUseDefaultCol(e) {
        setUseDefaultCol(e.target.checked)
        if (e.target.checked) props.setParams({...props.params, field: null})
    }

    function changeZeroIsInvalid(e) {
        props.setParams({...props.params, zeroIsInvalid: e.target.checked})
    }

    function handleChange(value) {
        props.setParams({...props.params, field: numCols[value]})
    }

    function valueChange(field, value) {
        let newParams = {...props.params}
        newParams[[field]] = value
        props.setParams(newParams)
    }

    function changeGroupSwitch(group, checked) {
        const excluded = (props.params.excludedGroups || []).filter(g => g !== group)
        props.setParams({...props.params, excludedGroups: checked ? excluded : excluded.concat(group)})
    }

    function showGroups() {
        const excluded = props.params.excludedGroups || []
        return <Space direction="vertical" size="small">
            <strong>Groups</strong>
            {groups.map(g => {
                return <span key={g}>
                    <span style={{display: "inline-block", minWidth: "120px", paddingRight: "10px"}}>{g}</span>
                    <Switch size="small" checked={!excluded.includes(g)}
                            onChange={(checked) => changeGroupSwitch(g, checked)}/>
                </span>
            })}
        </Space>
    }

    function filterInGroupChange(value) {
        props.setParams({...props.params, filterInGroup: value})
    }

    function showOptions() {
        return <Row gutter={24}>
            <Col span={groups.length > 0 ? 16 : 24}>
            <Space direction="vertical" size="middle">
                <Checkbox
                    onChange={changeUseDefaultCol} checked={useDefaultCol}>Use default intensity values [{props.intCol}]
                </Checkbox>
                <Select disabled={useDefaultCol}
                        value={props.params.field || props.intCol} style={{width: 250}} onChange={handleChange}>
                    {numCols.map((n, i) => {
                        return <Option key={i} value={i}>{n}</Option>
                    })}
                </Select>
                <span>
            <span style={{paddingRight: "10px"}}>Consider zero as invalid</span>
               <Checkbox
                   onChange={changeZeroIsInvalid} checked={props.params.zeroIsInvalid}>
                </Checkbox>
            </span>
                <span>
            <span style={{paddingRight: "10px"}}>Min number of valid values</span>
            <InputNumber
                value={props.params.minNrValid}
                min={0}
                onChange={(val) => valueChange("minNrValid", val)}></InputNumber>
            </span>
                <span>
            <span style={{paddingRight: "10px"}}>Required in</span>
            <Select value={props.params.filterInGroup} style={{width: 250}} onChange={filterInGroupChange}>
                <Option value={'total'}>total</Option>
                <Option value={'all_groups'}>each group</Option>
                <Option value={'one_group'}>at least one group</Option>
            </Select>
        </span>
            </Space>
            </Col>
            {groups.length > 0 && <Col span={8}>{showGroups()}</Col>}
        </Row>
    }

    return (<>
        {props.params && showOptions()}
    </>);
}
